using System.Text;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

public static class Program
{
    public static async Task<int> Main(string[] args)
    {
        ConfigureUtf8Console();

        using CancellationTokenSource cts = new();
        Console.CancelKeyPress += (_, e) =>
        {
            e.Cancel = true;
            cts.Cancel();
        };

        bool pretty = false;
        bool textOutput = false;
        try
        {
            ParsedCommandArgs parsed = ParsedCommandArgs.Parse(args);
            pretty = parsed.Global.Pretty;
            textOutput = parsed.Global.TextOutput;
            return await CommandRouter.ExecuteAsync(parsed, cts.Token).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (cts.IsCancellationRequested)
        {
            return CliExitCodes.Interrupted;
        }
        catch (CliTimeoutException ex)
        {
            WriteCliError("TIMEOUT", ex.Message, textOutput, pretty);
            return CliExitCodes.ServerOrUnknownError;
        }
        catch (OperationCanceledException ex)
        {
            WriteCliError("TIMEOUT", $"请求被取消或超时：{ex.Message}", textOutput, pretty);
            return CliExitCodes.ServerOrUnknownError;
        }
        catch (CliUsageException ex)
        {
            WriteCliError(CliErrorCodes.INVALID_ARGUMENTS, ex.Message, textOutput, pretty);
            return CliExitCodes.InvalidArguments;
        }
        catch (CliUnreachableException ex)
        {
            WriteCliError("SERVER_UNREACHABLE", ex.Message, textOutput, pretty);
            return CliExitCodes.ServerUnreachable;
        }
        catch (Exception ex)
        {
            WriteCliError(CliErrorCodes.INTERNAL_ERROR, ex.Message, textOutput, pretty);
            return CliExitCodes.ServerOrUnknownError;
        }
    }

    private static void ConfigureUtf8Console()
    {
        UTF8Encoding utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
        try
        {
            Console.InputEncoding = utf8NoBom;
        }
        catch
        {
            // 部分无控制台重定向宿主可能拒绝修改 InputEncoding
        }

        try
        {
            Console.OutputEncoding = utf8NoBom;
        }
        catch
        {
            // 忽略无控制台环境异常
        }
    }

    private static void WriteCliError(string code, string message, bool textOutput, bool pretty)
    {
        if (textOutput)
        {
            Console.Error.WriteLine($"[{code}] {message}");
            return;
        }

        CliInvokeResponse err = new()
        {
            Ok = false,
            Tool = string.Empty,
            Error = new CliErrorPayload
            {
                Code = code,
                Message = message
            }
        };
        Console.Error.WriteLine(CliJson.Serialize(err, CliProtocolJsonContext.Default.CliInvokeResponse, pretty));
    }
}
