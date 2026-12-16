namespace AgentBoard.Core.Constants;

public static class AttachmentConsts
{
    public const string DEFAULT_ATTACHMENTS_SUBDIR = "attachments";
    public const string DEFAULT_TASK_STORAGE_SUBDIR = "task-storage";
    public const string TASK_STORAGE_FOLDER_PREFIX = "task-";
    public const string STAGING_ATTACHMENTS_SUBDIR = "staging";
    public const string TASK_DEFAULT_ATTACHMENTS_SUBDIR = "attachments";
    public const string ATTACHMENT_ID_PREFIX = "att_";
    public const long MAX_ATTACHMENT_SIZE_BYTES = 25L * 1024 * 1024;
    public const long MAX_INLINE_MCP_CONTENT_BYTES = 8L * 1024 * 1024;
    public const long MAX_TEXT_DOCUMENT_SIZE_BYTES = 4L * 1024 * 1024;
    public const int MAX_ATTACHMENTS_PER_TASK = 50;
    public const int MAX_ATTACHMENTS_PER_MESSAGE = 10;
    public const int MAX_FILE_NAME_LENGTH = 120;
    public const int MAX_RELATIVE_PATH_LENGTH = 260;
    public const int MAX_STORAGE_NAME_BASE_LENGTH = 64;
    public const int MAX_CAPTION_LENGTH = 300;
    public const string DEFAULT_MIME_TYPE = "application/octet-stream";
    public const string IMAGE_MIME_PREFIX = "image/";
    public const string DOWNLOAD_URL_PREFIX = "/api/attachments/";
    public const long CAS_DEDUP_THRESHOLD_BYTES = 16L * 1024;
    public const string CAS_BLOBS_SUBDIR = "blobs";
}
