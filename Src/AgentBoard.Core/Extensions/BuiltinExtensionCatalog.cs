namespace AgentBoard.Core.Extensions;

/// <summary>
/// 内置只读示范扩展目录（纯 C# 分析与只读报告导出，零外部 Shell 风险）：
/// - builtin:repo-health-audit
/// - builtin:delivery-manifest
/// </summary>
public static class BuiltinExtensionCatalog
{
    private const string RepoHealthAuditManifestJson = """
{
  "protocol": "agentboard.extensions/1",
  "id": "repo-health-audit",
  "version": "1.0.0",
  "name": "仓库健康度只读审计",
  "description": "只读扫描当前仓库的工单状态分布、阻塞项、待审批扩范围与经验库沉淀健康度，并输出可独立 SHA-256 核验的审计报告。",
  "kind": "read_only_analyzer",
  "permissions": [
    "tasks.read",
    "governance.read",
    "knowledge.read",
    "storage.export"
  ],
  "commands": [
    {
      "name": "audit",
      "title": "执行仓库健康度只读审计",
      "description": "统计阻塞工单、待审批扩范围与经验库条目，并产出可核验 JSON/Markdown 报告。",
      "handler": "builtin:repo-health-audit",
      "reportFormat": "json",
      "requiresTask": false,
      "inputSchema": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "focus": {
            "type": "string",
            "title": "审计维度",
            "description": "聚焦全部维度或单一维度",
            "enum": ["all", "blocked", "governance", "knowledge"],
            "default": "all"
          },
          "includeArchived": {
            "type": "boolean",
            "title": "包含已归档工单",
            "default": false
          },
          "maxItems": {
            "type": "integer",
            "title": "明细条数上限",
            "minimum": 1,
            "maximum": 200,
            "default": 50
          },
          "format": {
            "type": "string",
            "title": "报告格式",
            "enum": ["json", "markdown"],
            "default": "json"
          }
        }
      }
    }
  ]
}
""";

    private const string DeliveryManifestJson = """
{
  "protocol": "agentboard.extensions/1",
  "id": "delivery-manifest",
  "version": "1.0.0",
  "name": "交付清单导出器",
  "description": "按封闭参数导出仓库或单工单的结构化交付清单（含修订号、范围、审阅结论与子单状态），产出可独立回读核验的清单产物。",
  "kind": "report_exporter",
  "permissions": [
    "tasks.read",
    "governance.read",
    "storage.export"
  ],
  "commands": [
    {
      "name": "export",
      "title": "导出仓库交付清单",
      "description": "导出符合状态筛选条件的工单交付清单及治理状态摘要。",
      "handler": "builtin:delivery-manifest",
      "reportFormat": "json",
      "requiresTask": false,
      "inputSchema": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "statusFilter": {
            "type": "string",
            "title": "状态筛选",
            "enum": ["all", "done", "active", "blocked"],
            "default": "all"
          },
          "includeGovernance": {
            "type": "boolean",
            "title": "包含治理与审阅摘要",
            "default": true
          },
          "includeSubtasks": {
            "type": "boolean",
            "title": "包含子工单",
            "default": true
          },
          "maxTasks": {
            "type": "integer",
            "title": "最大导出工单数",
            "minimum": 1,
            "maximum": 500,
            "default": 100
          },
          "format": {
            "type": "string",
            "title": "导出格式",
            "enum": ["json", "markdown"],
            "default": "json"
          }
        }
      }
    },
    {
      "name": "task-summary",
      "title": "导出单工单交付摘要",
      "description": "针对指定工单导出完整交付摘要（含修订号、范围、最新审阅结论与关键路径）。",
      "handler": "builtin:task-delivery-summary",
      "reportFormat": "markdown",
      "requiresTask": true,
      "inputSchema": {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "includeGovernance": {
            "type": "boolean",
            "title": "包含治理与审阅明细",
            "default": true
          },
          "format": {
            "type": "string",
            "title": "导出格式",
            "enum": ["markdown", "json"],
            "default": "markdown"
          }
        }
      }
    }
  ]
}
""";

    private static readonly Lazy<IReadOnlyList<DiscoveredExtension>> CachedBuiltins = new(BuildBuiltins);

    public static IReadOnlyList<DiscoveredExtension> GetBuiltins() => CachedBuiltins.Value;

    private static IReadOnlyList<DiscoveredExtension> BuildBuiltins()
    {
        List<DiscoveredExtension> list = [];
        foreach (string json in new[] { RepoHealthAuditManifestJson, DeliveryManifestJson })
        {
            (ExtensionManifest manifest, string sha256) = ExtensionManifestValidator.ParseAndValidate(json, "builtin");
            list.Add(new DiscoveredExtension
            {
                Ref = $"builtin:{manifest.Id}",
                Id = manifest.Id,
                Layer = ExtensionLayer.Builtin,
                SourcePath = null,
                ManifestSha256 = sha256,
                Manifest = manifest,
                Shadowed = false
            });
        }

        return list;
    }
}
