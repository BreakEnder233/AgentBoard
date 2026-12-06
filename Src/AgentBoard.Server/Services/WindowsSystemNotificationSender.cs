using System.Security;
using System.Text;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// Windows 原生桌面通知发送器：优先通过 WinRT ToastNotificationManager 发送系统通知，
/// 不可用时静默回退到系统托盘气球提示，全程隐藏控制台窗口。
/// </summary>
public sealed class WindowsSystemNotificationSender : ISystemNotificationSender
{
    private const string POWERSHELL_EXE = "powershell.exe";
    private const string POWERSHELL_AUMID = @"{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\WindowsPowerShell\v1.0\powershell.exe";
    private static readonly TimeSpan NotifyTimeout = TimeSpan.FromSeconds(10);

    private readonly IProcessRunner _processRunner;

    public WindowsSystemNotificationSender(IProcessRunner processRunner)
    {
        _processRunner = processRunner;
    }

    public bool IsSupported => OperatingSystem.IsWindows();

    public async Task<(bool Succeeded, string? ErrorMessage)> SendAsync(
        string title,
        string message,
        CancellationToken cancellationToken)
    {
        if (!IsSupported)
        {
            return (false, "当前操作系统不支持 Windows 桌面通知。");
        }

        string safeTitle = SecurityElement.Escape(title ?? string.Empty) ?? string.Empty;
        string safeMessage = SecurityElement.Escape(message ?? string.Empty) ?? string.Empty;
        string rawTitleEscaped = (title ?? string.Empty).Replace("'", "''", StringComparison.Ordinal);
        string rawMessageEscaped = (message ?? string.Empty).Replace("'", "''", StringComparison.Ordinal);

        string script = $$"""
            $ErrorActionPreference = 'Stop'
            try {
                [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
                [Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom.XmlDocument, ContentType = WindowsRuntime] | Out-Null
                $xmlText = @"
            <toast>
              <visual>
                <binding template="ToastGeneric">
                  <text>{{safeTitle}}</text>
                  <text>{{safeMessage}}</text>
                </binding>
              </visual>
            </toast>
            "@
                $doc = New-Object Windows.Data.Xml.Dom.XmlDocument
                $doc.LoadXml($xmlText)
                $toast = [Windows.UI.Notifications.ToastNotification]::new($doc)
                $notifier = [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier('{{POWERSHELL_AUMID}}')
                $notifier.Show($toast)
            } catch {
                Add-Type -AssemblyName System.Windows.Forms
                Add-Type -AssemblyName System.Drawing
                $icon = New-Object System.Windows.Forms.NotifyIcon
                $icon.Icon = [System.Drawing.SystemIcons]::Information
                $icon.Visible = $true
                $icon.ShowBalloonTip(5000, '{{rawTitleEscaped}}', '{{rawMessageEscaped}}', [System.Windows.Forms.ToolTipIcon]::Info)
                Start-Sleep -Milliseconds 1500
                $icon.Dispose()
            }
            """;

        string encoded = Convert.ToBase64String(Encoding.Unicode.GetBytes(script));
        CommandExecutionResult result = await _processRunner.RunAsync(
            POWERSHELL_EXE,
            ["-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-EncodedCommand", encoded],
            Environment.CurrentDirectory,
            NotifyTimeout,
            cancellationToken).ConfigureAwait(false);

        return result.Succeeded
            ? (true, null)
            : (false, string.IsNullOrWhiteSpace(result.CombinedOutput)
                ? $"发送 Windows 系统通知失败（退出码 {result.ExitCode}）。"
                : result.CombinedOutput.Trim());
    }
}
