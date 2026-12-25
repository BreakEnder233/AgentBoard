using System.Text.Json;
using System.Text.Json.Nodes;

namespace AgentBoard.Server.Services;

/// <summary>
/// `--brief` 精简投影器：
/// 对高频大响应（board_get_task / board_list_tasks / board_workflow_run / board_manage_governance /
/// board_list_messages / board_manage_attachments / board_submit_for_merge / board_run_tests）
/// 裁剪冗长正文与全量事件列表，仅保留 id/revision/status/summary/计数与关键路径，显著压缩对话上下文字节数。
/// </summary>
public static class CliBriefResponseProjector
{
    private const int DefaultSummaryMaxChars = 240;
    private const int MessagePreviewMaxChars = 160;

    public static JsonElement Project(string toolName, JsonElement data)
    {
        if (data.ValueKind != JsonValueKind.Object)
        {
            return data;
        }

        JsonObject projected = toolName switch
        {
            "board_get_task" => ProjectGetTask(data),
            "board_list_tasks" => ProjectListTasks(data),
            "board_workflow_run" => ProjectWorkflowRun(data),
            "board_manage_governance" => ProjectGovernance(data),
            "board_list_messages" => ProjectListMessages(data),
            "board_manage_attachments" => ProjectAttachments(data),
            "board_submit_for_merge" => ProjectSubmitForMerge(data),
            "board_run_tests" => ProjectRunTests(data),
            _ => ProjectFallback(data)
        };

        using JsonDocument doc = JsonDocument.Parse(projected.ToJsonString());
        return doc.RootElement.Clone();
    }

    private static JsonObject ProjectGetTask(JsonElement root)
    {
        JsonElement detail = TryObj(root, "detail") ?? root;
        JsonElement task = TryObj(detail, "task") ?? detail;

        JsonObject result = new()
        {
            ["brief"] = true
        };
        CopyIfPresent(task, result, "id");
        CopyIfPresent(task, result, "revision");
        CopyIfPresent(task, result, "parentTaskId");
        CopyIfPresent(task, result, "title");
        CopyIfPresent(task, result, "status");
        CopyIfPresent(task, result, "executionMode");
        CopyIfPresent(task, result, "priority");
        CopyIfPresent(task, result, "branchName");
        CopyIfPresent(task, result, "worktreePath");
        CopyIfPresent(task, result, "sessionId");
        CopyIfPresent(task, result, "workflowId");
        CopyIfPresent(task, result, "workflowRunId");
        CopyIfPresent(task, result, "updatedAtUtc");

        string? summarySource = GetStr(task, "completionSummary")
            ?? GetStr(task, "planSummary")
            ?? GetStr(task, "description");
        if (!string.IsNullOrWhiteSpace(summarySource))
        {
            result["summary"] = Truncate(summarySource, DefaultSummaryMaxChars);
        }

        JsonObject counts = new()
        {
            ["events"] = GetArrayCount(detail, "events"),
            ["stageSpans"] = GetArrayCount(detail, "stageSpans"),
            ["messages"] = GetArrayCount(detail, "messages"),
            ["unreadMessages"] = GetInt(detail, "unreadMessageCount") ?? 0,
            ["attachments"] = GetArrayCount(detail, "attachments"),
            ["workspaceFiles"] = GetArrayCount(detail, "workspaceFiles"),
            ["subtasks"] = GetArrayCount(detail, "subtasks"),
            ["dependencies"] = GetArrayCount(task, "dependencyIds"),
            ["allowedScopes"] = GetArrayCount(task, "allowedScopes"),
            ["excludedScopes"] = GetArrayCount(task, "excludedScopes"),
            ["changedFiles"] = GetArrayCount(task, "changedFiles")
        };
        result["counts"] = counts;

        JsonObject keyPaths = new();
        CopyIfPresent(detail, keyPaths, "storageDirPath");
        CopyIfPresent(task, keyPaths, "planDocPath");
        CopyIfPresent(task, keyPaths, "walkthroughDocPath");
        if (keyPaths.Count > 0)
        {
            result["keyPaths"] = keyPaths;
        }

        if (TryObj(detail, "governance") is JsonElement gov)
        {
            JsonObject govBrief = new();
            CopyIfPresent(gov, govBrief, "taskRevision");
            CopyIfPresent(gov, govBrief, "planVersion");
            CopyIfPresent(gov, govBrief, "scopeRevision");
            CopyIfPresent(gov, govBrief, "pendingExpandCount");
            CopyIfPresent(gov, govBrief, "latestReviewVerdict");
            CopyIfPresent(gov, govBrief, "latestReviewStale");
            CopyIfPresent(gov, govBrief, "parentAuditStale");
            result["governance"] = govBrief;
        }

        CopyIfPresent(root, result, "liveSessionState");
        return result;
    }

    private static JsonObject ProjectListTasks(JsonElement root)
    {
        JsonObject result = new()
        {
            ["brief"] = true
        };
        CopyIfPresent(root, result, "count");
        CopyIfPresent(root, result, "totalCount");
        CopyIfPresent(root, result, "hasMore");

        JsonArray briefTasks = [];
        if (TryArr(root, "tasks") is JsonElement tasks)
        {
            foreach (JsonElement t in tasks.EnumerateArray())
            {
                JsonObject item = new();
                CopyIfPresent(t, item, "id");
                CopyIfPresent(t, item, "revision");
                CopyIfPresent(t, item, "parentTaskId");
                CopyIfPresent(t, item, "title");
                CopyIfPresent(t, item, "status");
                CopyIfPresent(t, item, "priority");
                CopyIfPresent(t, item, "executionMode");
                CopyIfPresent(t, item, "workflowId");
                CopyIfPresent(t, item, "updatedAtUtc");
                briefTasks.Add(item);
            }
        }

        result["tasks"] = briefTasks;
        if (!result.ContainsKey("count"))
        {
            result["count"] = briefTasks.Count;
        }

        return result;
    }

    private static JsonObject ProjectWorkflowRun(JsonElement root)
    {
        JsonObject result = new()
        {
            ["brief"] = true
        };
        CopyIfPresent(root, result, "succeeded");
        CopyIfPresent(root, result, "repoId");

        JsonElement run = TryObj(root, "run") ?? root;
        CopyIfPresent(run, result, "runId");
        CopyIfPresent(run, result, "workflowId");
        CopyIfPresent(run, result, "workflowName");
        CopyIfPresent(run, result, "taskId");
        CopyIfPresent(run, result, "status");
        CopyIfPresent(run, result, "currentStepId");
        CopyIfPresent(run, result, "currentExecutionId");
        CopyIfPresent(run, result, "currentStepToken");
        CopyIfPresent(run, result, "round");
        CopyIfPresent(run, result, "storageDirPath");
        CopyIfPresent(run, result, "updatedAtUtc");

        if (TryObj(root, "directive") is JsonElement directive)
        {
            JsonObject dirBrief = new();
            CopyIfPresent(directive, dirBrief, "kind");
            CopyIfPresent(directive, dirBrief, "stepId");
            CopyIfPresent(directive, dirBrief, "executionId");
            CopyIfPresent(directive, dirBrief, "stepToken");
            string? msg = GetStr(directive, "message");
            if (!string.IsNullOrWhiteSpace(msg))
            {
                dirBrief["message"] = Truncate(msg, DefaultSummaryMaxChars);
            }
            result["directive"] = dirBrief;
        }

        if (TryObj(root, "currentPrompt") is JsonElement prompt)
        {
            JsonObject pBrief = new();
            CopyIfPresent(prompt, pBrief, "stepId");
            CopyIfPresent(prompt, pBrief, "stepTitle");
            string? rendered = GetStr(prompt, "renderedPrompt");
            if (!string.IsNullOrWhiteSpace(rendered))
            {
                pBrief["promptBytes"] = rendered.Length;
                pBrief["promptPreview"] = Truncate(rendered, MessagePreviewMaxChars);
            }
            result["currentPrompt"] = pBrief;
        }

        if (TryArr(root, "executions") is JsonElement execs)
        {
            int count = 0;
            JsonElement? last = null;
            foreach (JsonElement e in execs.EnumerateArray())
            {
                count++;
                last = e;
            }
            result["executionCount"] = count;
            if (last.HasValue && last.Value.ValueKind == JsonValueKind.Object)
            {
                JsonObject lastBrief = new();
                CopyIfPresent(last.Value, lastBrief, "executionId");
                CopyIfPresent(last.Value, lastBrief, "stepId");
                CopyIfPresent(last.Value, lastBrief, "status");
                CopyIfPresent(last.Value, lastBrief, "verdict");
                CopyIfPresent(last.Value, lastBrief, "artifactPath");
                string? sum = GetStr(last.Value, "summary");
                if (!string.IsNullOrWhiteSpace(sum))
                {
                    lastBrief["summary"] = Truncate(sum, DefaultSummaryMaxChars);
                }
                result["latestExecution"] = lastBrief;
            }
        }

        if (TryObj(root, "pendingApproval") is JsonElement pending)
        {
            JsonObject paBrief = new();
            CopyIfPresent(pending, paBrief, "stepId");
            CopyIfPresent(pending, paBrief, "stepTitle");
            CopyIfPresent(pending, paBrief, "taskRevision");
            CopyIfPresent(pending, paBrief, "waitingApproval");
            result["pendingApproval"] = paBrief;
        }

        return result;
    }

    private static JsonObject ProjectGovernance(JsonElement root)
    {
        JsonObject result = new()
        {
            ["brief"] = true
        };

        // Case 1: TaskGovernanceDetail (action=get)
        if (root.TryGetProperty("scopeEnforcement", out _) || root.TryGetProperty("planVersions", out _))
        {
            CopyIfPresent(root, result, "taskId");
            CopyIfPresent(root, result, "taskRevision");
            CopyIfPresent(root, result, "scopeEnforcement");
            CopyIfPresent(root, result, "reviewPolicy");
            CopyIfPresent(root, result, "allowAgentSelfExpandScope");
            CopyIfPresent(root, result, "requireParentAuditRound");
            CopyIfPresent(root, result, "parentAuditSatisfied");
            CopyIfPresent(root, result, "parentAuditStale");

            int pendingExpands = 0;
            if (TryArr(root, "scopeRevisions") is JsonElement scopeRevs)
            {
                foreach (JsonElement sr in scopeRevs.EnumerateArray())
                {
                    if (string.Equals(GetStr(sr, "status"), "Pending", StringComparison.OrdinalIgnoreCase))
                    {
                        pendingExpands++;
                    }
                }
            }

            result["counts"] = new JsonObject
            {
                ["planVersions"] = GetArrayCount(root, "planVersions"),
                ["scopeRevisions"] = GetArrayCount(root, "scopeRevisions"),
                ["allowedScopes"] = GetArrayCount(root, "cumulativeAllowedScopes"),
                ["excludedScopes"] = GetArrayCount(root, "excludedScopes"),
                ["pendingExpands"] = pendingExpands,
                ["reviews"] = GetArrayCount(root, "reviews"),
                ["rounds"] = GetArrayCount(root, "rounds"),
                ["parentAuditRounds"] = GetArrayCount(root, "parentAuditRounds")
            };

            if (TryObj(root, "latestPlanVersion") is JsonElement lp)
            {
                JsonObject lpBrief = new();
                CopyIfPresent(lp, lpBrief, "version");
                CopyIfPresent(lp, lpBrief, "sha256");
                CopyIfPresent(lp, lpBrief, "planDocPath");
                string? sum = GetStr(lp, "summary");
                if (!string.IsNullOrWhiteSpace(sum))
                {
                    lpBrief["summary"] = Truncate(sum, DefaultSummaryMaxChars);
                }
                result["latestPlanVersion"] = lpBrief;
            }

            if (TryObj(root, "latestReview") is JsonElement lr)
            {
                JsonObject lrBrief = new();
                CopyIfPresent(lr, lrBrief, "verdict");
                CopyIfPresent(lr, lrBrief, "candidateFingerprint");
                CopyIfPresent(lr, lrBrief, "reportPath");
                lrBrief["findingsCount"] = GetArrayCount(lr, "findings");
                result["latestReview"] = lrBrief;
            }

            if (TryObj(root, "latestParentAudit") is JsonElement lpa)
            {
                JsonObject lpaBrief = new();
                CopyIfPresent(lpa, lpaBrief, "roundNumber");
                CopyIfPresent(lpa, lpaBrief, "verdict");
                CopyIfPresent(lpa, lpaBrief, "blockingFindingsCount");
                CopyIfPresent(lpa, lpaBrief, "reportPath");
                result["latestParentAudit"] = lpaBrief;
            }

            return result;
        }

        // Case 2: check_scope / request_expand / approve_expand / reject_expand / record_review
        CopyIfPresent(root, result, "autoApproved");
        CopyIfPresent(root, result, "isViolation");
        CopyIfPresent(root, result, "shouldBlock");
        CopyIfPresent(root, result, "verdict");
        CopyIfPresent(root, result, "escalatedToParentTaskId");
        CopyIfPresent(root, result, "nextStepHint");
        if (TryArr(root, "newlyAddedPaths") is JsonElement added)
        {
            result["newlyAddedPathsCount"] = added.GetArrayLength();
        }
        if (TryArr(root, "outOfScopeFiles") is JsonElement oos)
        {
            result["outOfScopeCount"] = oos.GetArrayLength();
        }
        if (TryObj(root, "revision") is JsonElement rev)
        {
            JsonObject revBrief = new();
            CopyIfPresent(rev, revBrief, "id");
            CopyIfPresent(rev, revBrief, "taskId");
            CopyIfPresent(rev, revBrief, "revision");
            CopyIfPresent(rev, revBrief, "status");
            revBrief["addedPathsCount"] = GetArrayCount(rev, "addedPaths");
            result["revision"] = revBrief;
        }

        return result;
    }

    private static JsonObject ProjectListMessages(JsonElement root)
    {
        JsonObject result = new()
        {
            ["brief"] = true
        };
        CopyIfPresent(root, result, "taskId");
        CopyIfPresent(root, result, "unreadCount");

        JsonArray briefMsgs = [];
        if (TryArr(root, "messages") is JsonElement msgs)
        {
            foreach (JsonElement m in msgs.EnumerateArray())
            {
                JsonObject item = new();
                CopyIfPresent(m, item, "id");
                CopyIfPresent(m, item, "fromTaskId");
                CopyIfPresent(m, item, "senderRole");
                CopyIfPresent(m, item, "kind");
                string? content = GetStr(m, "content");
                if (content is not null)
                {
                    item["preview"] = Truncate(content, MessagePreviewMaxChars);
                    item["contentBytes"] = content.Length;
                }
                item["attachmentCount"] = GetArrayCount(m, "attachments");
                CopyIfPresent(m, item, "readAtUtc");
                CopyIfPresent(m, item, "ackedAtUtc");
                CopyIfPresent(m, item, "createdAtUtc");
                briefMsgs.Add(item);
            }
        }

        result["count"] = briefMsgs.Count;
        result["messages"] = briefMsgs;
        return result;
    }

    private static JsonObject ProjectAttachments(JsonElement root)
    {
        JsonObject result = new()
        {
            ["brief"] = true
        };
        CopyIfPresent(root, result, "taskId");
        CopyIfPresent(root, result, "storageDirPath");
        CopyIfPresent(root, result, "message");
        CopyIfPresent(root, result, "replacedCount");
        CopyIfPresent(root, result, "deleted");

        if (TryArr(root, "workspaceFiles") is JsonElement files)
        {
            JsonArray compactFiles = [];
            foreach (JsonElement f in files.EnumerateArray())
            {
                JsonObject item = new();
                CopyIfPresent(f, item, "relativePath");
                CopyIfPresent(f, item, "role");
                CopyIfPresent(f, item, "sizeBytes");
                CopyIfPresent(f, item, "updatedAtUtc");
                compactFiles.Add(item);
            }
            result["workspaceFileCount"] = compactFiles.Count;
            result["attachmentCount"] = GetArrayCount(root, "attachments");
            result["files"] = compactFiles;
            return result;
        }

        if (TryObj(root, "file") is JsonElement fileObj)
        {
            CopyIfPresent(fileObj, result, "relativePath");
            CopyIfPresent(fileObj, result, "role");
            CopyIfPresent(fileObj, result, "sizeBytes");
            CopyIfPresent(fileObj, result, "storagePath");
        }

        if (root.TryGetProperty("content", out JsonElement contentEl) && contentEl.ValueKind == JsonValueKind.String)
        {
            string raw = contentEl.GetString() ?? string.Empty;
            CopyIfPresent(root, result, "totalLines");
            CopyIfPresent(root, result, "startLine");
            CopyIfPresent(root, result, "endLine");
            result["contentBytes"] = raw.Length;
            result["preview"] = Truncate(raw, DefaultSummaryMaxChars);
        }

        return result;
    }

    private static JsonObject ProjectSubmitForMerge(JsonElement root)
    {
        JsonObject result = new()
        {
            ["brief"] = true
        };
        CopyIfPresent(root, result, "id");
        CopyIfPresent(root, result, "revision");
        CopyIfPresent(root, result, "status");
        CopyIfPresent(root, result, "autoMerge");
        CopyIfPresent(root, result, "branchName");
        CopyIfPresent(root, result, "deliveredBranchHash");
        CopyIfPresent(root, result, "asyncVerificationQueued");
        CopyIfPresent(root, result, "blockedByUnreadMessages");
        if (TryArr(root, "unreadInstructions") is JsonElement unread)
        {
            result["unreadInstructionCount"] = unread.GetArrayLength();
        }
        CopyIfPresent(root, result, "waitMergeCommand");
        string? msg = GetStr(root, "message");
        if (!string.IsNullOrWhiteSpace(msg))
        {
            result["summary"] = Truncate(msg, DefaultSummaryMaxChars);
        }

        return result;
    }

    private static JsonObject ProjectRunTests(JsonElement root)
    {
        JsonObject result = new()
        {
            ["brief"] = true
        };
        JsonElement run = TryObj(root, "run") ?? root;
        CopyIfPresent(run, result, "runId");
        CopyIfPresent(run, result, "taskId");
        CopyIfPresent(run, result, "status");
        CopyIfPresent(run, result, "verifyPreset");
        CopyIfPresent(run, result, "passed");
        CopyIfPresent(run, result, "exitCode");
        CopyIfPresent(run, result, "durationMs");
        CopyIfPresent(run, result, "logPath");
        CopyIfPresent(root, result, "waitTestCommand");
        CopyIfPresent(root, result, "queuePosition");
        CopyIfPresent(root, result, "reused");

        string? summary = GetStr(run, "summary") ?? GetStr(root, "message") ?? GetStr(run, "error");
        if (!string.IsNullOrWhiteSpace(summary))
        {
            result["summary"] = Truncate(summary, DefaultSummaryMaxChars);
        }

        return result;
    }

    private static JsonObject ProjectFallback(JsonElement root)
    {
        JsonObject result = new();
        foreach (JsonProperty prop in root.EnumerateObject())
        {
            if (prop.Value.ValueKind == JsonValueKind.String)
            {
                string s = prop.Value.GetString() ?? string.Empty;
                result[prop.Name] = s.Length > 1024 ? Truncate(s, 1024) : s;
            }
            else
            {
                result[prop.Name] = JsonNode.Parse(prop.Value.GetRawText());
            }
        }
        result["brief"] = true;
        return result;
    }

    private static JsonElement? TryObj(JsonElement el, string prop)
    {
        return el.ValueKind == JsonValueKind.Object &&
               el.TryGetProperty(prop, out JsonElement val) &&
               val.ValueKind == JsonValueKind.Object
            ? val
            : null;
    }

    private static JsonElement? TryArr(JsonElement el, string prop)
    {
        return el.ValueKind == JsonValueKind.Object &&
               el.TryGetProperty(prop, out JsonElement val) &&
               val.ValueKind == JsonValueKind.Array
            ? val
            : null;
    }

    private static string? GetStr(JsonElement el, string prop)
    {
        return el.ValueKind == JsonValueKind.Object &&
               el.TryGetProperty(prop, out JsonElement val) &&
               val.ValueKind == JsonValueKind.String
            ? val.GetString()
            : null;
    }

    private static int? GetInt(JsonElement el, string prop)
    {
        return el.ValueKind == JsonValueKind.Object &&
               el.TryGetProperty(prop, out JsonElement val) &&
               val.ValueKind == JsonValueKind.Number &&
               val.TryGetInt32(out int v)
            ? v
            : null;
    }

    private static int GetArrayCount(JsonElement el, string prop)
    {
        return TryArr(el, prop) is JsonElement arr ? arr.GetArrayLength() : 0;
    }

    private static void CopyIfPresent(JsonElement source, JsonObject target, string prop)
    {
        if (source.ValueKind == JsonValueKind.Object &&
            source.TryGetProperty(prop, out JsonElement val) &&
            val.ValueKind is not JsonValueKind.Null and not JsonValueKind.Undefined)
        {
            target[prop] = JsonNode.Parse(val.GetRawText());
        }
    }

    private static string Truncate(string raw, int maxChars)
    {
        string normalized = raw.Trim();
        if (normalized.Length <= maxChars)
        {
            return normalized;
        }

        return normalized[..Math.Max(1, maxChars - 1)] + "…";
    }
}
