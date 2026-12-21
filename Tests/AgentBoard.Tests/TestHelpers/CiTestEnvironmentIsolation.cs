using System.Runtime.CompilerServices;
using System.Text;

namespace AgentBoard.Tests.TestHelpers;

/// <summary>
/// 测试程序集级环境隔离：自动剥离宿主机全局/系统 ~/.gitconfig 依赖，
/// 防止本机个人配置（如 init.defaultBranch=main、core.autocrlf=false、全局 user.name）
/// 掩盖测试缺陷导致“本机全绿、GitHub Actions CI 失败”。
/// </summary>
internal static class CiTestEnvironmentIsolation
{
    private static readonly object InitLock = new();
    private static bool _initialized;

    [ModuleInitializer]
    internal static void Initialize()
    {
        lock (InitLock)
        {
            if (_initialized)
            {
                return;
            }

            _initialized = true;

            // 允许极端调试场景显式继承宿主 Git 配置
            if (string.Equals(
                    Environment.GetEnvironmentVariable("AGENTBOARD_TEST_INHERIT_GIT_CONFIG"),
                    "1",
                    StringComparison.Ordinal))
            {
                return;
            }

            // 若外层（如 VerifyCi.ps1）已显式注入隔离 GIT_CONFIG_GLOBAL，则尊重外层仿真配置
            string? existingGlobal = Environment.GetEnvironmentVariable("GIT_CONFIG_GLOBAL");
            if (string.IsNullOrWhiteSpace(existingGlobal))
            {
                try
                {
                    string isolatedConfigPath = Path.Combine(
                        Path.GetTempPath(),
                        $"agentboard-test-isolated-gitconfig-{Environment.ProcessId}.conf");
                    if (!File.Exists(isolatedConfigPath))
                    {
                        // 刻意不写 user.name/user.email，且保留与 GitHub Actions Windows Runner 一致的严苛默认值
                        // （init.defaultBranch=master、core.autocrlf=true），迫使所有测试显式声明自身 Git 契约。
                        File.WriteAllText(
                            isolatedConfigPath,
                            "[init]\n\tdefaultBranch = master\n[core]\n\tautocrlf = true\n\tquotepath = true\n",
                            new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
                    }

                    Environment.SetEnvironmentVariable("GIT_CONFIG_GLOBAL", isolatedConfigPath);
                }
                catch
                {
                    // 临时目录不可写时不阻塞测试启动
                }
            }

            if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("GIT_CONFIG_NOSYSTEM")))
            {
                Environment.SetEnvironmentVariable("GIT_CONFIG_NOSYSTEM", "1");
            }
        }
    }
}
