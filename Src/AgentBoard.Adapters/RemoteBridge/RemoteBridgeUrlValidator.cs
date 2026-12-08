namespace AgentBoard.Adapters.RemoteBridge;

/// <summary>
/// 远程插件桥接地址安全校验器：仅允许本机回环 HTTP/HTTPS 地址且禁止携带 UserInfo。
/// </summary>
public static class RemoteBridgeUrlValidator
{
    public static string NormalizeAndValidate(string? rawUrl)
    {
        if (string.IsNullOrWhiteSpace(rawUrl))
        {
            throw new ArgumentException("桥接地址不能为空。", nameof(rawUrl));
        }

        string trimmed = rawUrl.Trim();
        if (!Uri.TryCreate(trimmed, UriKind.Absolute, out Uri? uri))
        {
            throw new ArgumentException($"桥接地址 \"{trimmed}\" 不是合法的绝对 URL。", nameof(rawUrl));
        }

        if (!string.Equals(uri.Scheme, Uri.UriSchemeHttp, StringComparison.OrdinalIgnoreCase) &&
            !string.Equals(uri.Scheme, Uri.UriSchemeHttps, StringComparison.OrdinalIgnoreCase))
        {
            throw new ArgumentException($"桥接地址 \"{trimmed}\" 仅允许使用 http 或 https 协议。", nameof(rawUrl));
        }

        if (!string.IsNullOrEmpty(uri.UserInfo))
        {
            throw new ArgumentException($"桥接地址 \"{trimmed}\" 不允许包含用户信息（UserInfo）。", nameof(rawUrl));
        }

        if (!uri.IsLoopback)
        {
            throw new ArgumentException($"出于安全限制，桥接地址 \"{trimmed}\" 仅允许指向本机回环地址（127.0.0.1 / localhost / ::1）。", nameof(rawUrl));
        }

        return trimmed.TrimEnd('/');
    }

    public static bool TryNormalizeAndValidate(string? rawUrl, out string normalizedUrl, out string? errorMessage)
    {
        try
        {
            normalizedUrl = NormalizeAndValidate(rawUrl);
            errorMessage = null;
            return true;
        }
        catch (ArgumentException ex)
        {
            normalizedUrl = string.Empty;
            errorMessage = ex.Message;
            return false;
        }
    }
}
