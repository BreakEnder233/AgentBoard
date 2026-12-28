using System.Security.Cryptography;

namespace AgentBoard.Workflow.Storage;

/// <summary>
/// 生成按时间有序的 ULID（Crockford Base32）与高熵一次性令牌（StepToken / ApprovalNonce）。
/// </summary>
public static class WorkflowIdGenerator
{
    private const string CrockfordAlphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

    public static string NewRunId(WorkflowCarrierKind carrier)
    {
        string prefix = carrier switch
        {
            WorkflowCarrierKind.SessionLocal => "wfl_",
            WorkflowCarrierKind.TaskBound => "wft_",
            WorkflowCarrierKind.Delegated => "wfd_",
            _ => throw new ArgumentOutOfRangeException(nameof(carrier), carrier, $"不支持的工作流载体类型：{carrier}")
        };
        return prefix + NewUlidLower();
    }

    public static string NewExecutionId()
    {
        return "wfe_" + NewUlidLower();
    }

    public static string NewStepToken()
    {
        Span<byte> bytes = stackalloc byte[16];
        RandomNumberGenerator.Fill(bytes);
        return "wst_" + Convert.ToHexStringLower(bytes);
    }

    public static string NewApprovalNonce()
    {
        Span<byte> bytes = stackalloc byte[24];
        RandomNumberGenerator.Fill(bytes);
        return Convert.ToHexStringLower(bytes);
    }

    public static string NewUlidLower()
    {
        Span<byte> random = stackalloc byte[10];
        RandomNumberGenerator.Fill(random);

        long timestampMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        Span<char> chars = stackalloc char[26];

        // 48-bit timestamp -> 10 Base32 chars (big-endian)
        for (int i = 9; i >= 0; i--)
        {
            chars[i] = char.ToLowerInvariant(CrockfordAlphabet[(int)(timestampMs & 0x1F)]);
            timestampMs >>= 5;
        }

        // 80-bit randomness -> 16 Base32 chars
        int bitBuffer = 0;
        int bitsInBuffer = 0;
        int outIndex = 10;
        for (int i = 0; i < random.Length; i++)
        {
            bitBuffer = (bitBuffer << 8) | random[i];
            bitsInBuffer += 8;
            while (bitsInBuffer >= 5 && outIndex < 26)
            {
                bitsInBuffer -= 5;
                int val = (bitBuffer >> bitsInBuffer) & 0x1F;
                chars[outIndex++] = char.ToLowerInvariant(CrockfordAlphabet[val]);
            }
        }

        return new string(chars);
    }
}
