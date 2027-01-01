using AgentBoard.Protocol;

namespace AgentBoard.Cli;

internal static class CliHelpText
{
    public static void PrintHelp(string? roleFilter = null, string? topic = null)
    {
        string? normalizedRole = roleFilter?.Trim().ToLowerInvariant();
        if (!string.IsNullOrWhiteSpace(topic))
        {
            PrintTopicHelp(topic.Trim().ToLowerInvariant());
            return;
        }

        Console.WriteLine($"agentboard {CliVersionInfo.GetVersion()} — AgentBoard 统一轻量 CLI");
        Console.WriteLine();
        Console.WriteLine("全局参数:");
        Console.WriteLine("  --repo <id|path>        显式指定目标仓库（覆盖 AGENTBOARD_REPO_ID）");
        Console.WriteLine("  --task <id>             显式指定目标工单（覆盖 AGENTBOARD_TASK_ID）");
        Console.WriteLine("  --server <url>          服务端地址（覆盖 AGENTBOARD_SERVER_URL）");
        Console.WriteLine("  --user-home <path>      自定义用户配置目录（默认 ~/.agentboard）");
        Console.WriteLine("  --role <role>           约束工具角色权限：worker | orchestrator | ops");
        Console.WriteLine("  --if-revision <N>       乐观并发修订号门禁（冲突返回 409 STALE_REVISION，退出码 4）");
        Console.WriteLine("  --key <id>              幂等执行键（别名 --idempotency-key；同键同参重放，异参 409）");
        Console.WriteLine("  --brief                 精简投影模式，压缩高频大响应体积");
        Console.WriteLine("  --input <file|->        从 JSON 文件或标准输入加载基础参数对象");
        Console.WriteLine("  --pretty                格式化缩进输出 JSON");
        Console.WriteLine("  --text                  以人类可读纯文本模式输出");
        Console.WriteLine("  --no-auto-start         服务端不可达时不自动拉起守护进程");
        Console.WriteLine("  --no-sync-env           跳过 Antigravity 环境变量静默顺带同步");
        Console.WriteLine("  -h, --help              显示帮助（支持 agentboard help --role worker|orchestrator|ops）");
        Console.WriteLine("  -V, --version           显示版本号");
        Console.WriteLine();
        Console.WriteLine("长文本参数约定: 所有正文参数均支持 --<field>-file <path>、--<field>-stdin、@<path> 与 @-");
        Console.WriteLine();

        bool showWorker = string.IsNullOrEmpty(normalizedRole) || normalizedRole is ProtocolConsts.ROLE_WORKER or ProtocolConsts.ROLE_ORCHESTRATOR or ProtocolConsts.ROLE_OPS;
        bool showOrchestrator = string.IsNullOrEmpty(normalizedRole) || normalizedRole is ProtocolConsts.ROLE_ORCHESTRATOR or ProtocolConsts.ROLE_OPS;
        bool showOps = string.IsNullOrEmpty(normalizedRole) || normalizedRole is ProtocolConsts.ROLE_OPS;

        if (showWorker)
        {
            Console.WriteLine("Worker 核心命令 (13 工具):");
            Console.WriteLine("  task get [taskId] [--full]                           查看工单详情与未读消息");
            Console.WriteLine("  task progress [taskId] [--budget-bytes N]            查看定长进度摘要");
            Console.WriteLine("  test [run] [taskId] [--preset P] [--filter F] [--wait] 提交托管测试（--wait 单步阻塞等待）");
            Console.WriteLine("  submit [taskId] -m <s|@file> [--auto-merge true|false] [--ack] [--wait]  提交验收/入合入队列（别名 task submit）");
            Console.WriteLine("  complete [taskId] [-m <s|@file>]                     直接完成工单（别名 task complete）");
            Console.WriteLine("  block [taskId] --reason <r|@file>                    上报阻塞并通知人工（别名 task block）");
            Console.WriteLine("  gov get|check-scope|request-expand|record-review     治理门禁查询/扩范围/自审（别名 scope expand）");
            Console.WriteLine("  checkpoint save|list|diff|rollback [taskId]          管理工单仓外检查点（保存/列表/Diff/回滚）");
            Console.WriteLine("  msg send <targetTaskId> -m <c|@file>                 向工单发送消息或附件");
            Console.WriteLine("  msg steer [taskId] -m <c|@file> [--live] [--if-revision N]  追加运行中补充指令（下一步生效/支持即时追发）");
            Console.WriteLine("  msg steering [taskId] [--pending]                    查看运行中补充指令队列与消费状态");
            Console.WriteLine("  msg list [taskId] [--unread] [--no-mark-read]        读取工单信箱消息");
            Console.WriteLine("  file list|import|upload|write|edit|read|download|delete|open-folder  管理工单存储文件");
            Console.WriteLine("  collab wait [taskId] [--targets ...] [--block]       进入等待并释放执行槽（--block 同进程阻塞）");
            Console.WriteLine("  wf start|status|prompt|advance|cancel|delegate|delegations|delegate-cancel  运行、推进与多级只读委派工作流");
            Console.WriteLine("  wait test <runId> | collab [id] | merge [id] | task <id> | wf-step <runId> <execId> | wf-run <wfdId>");
            Console.WriteLine("  schema [topic] [--role worker|orchestrator|ops] [--example]  离线机器自省全量命令 Schema");
            Console.WriteLine();
        }

        if (showOrchestrator)
        {
            Console.WriteLine("Orchestrator 编排命令 (+15 工具):");
            Console.WriteLine("  task list|create|create-batch|update|publish|cancel|archive|commits|retry|reopen");
            Console.WriteLine("  plan submit [taskId] -m <s|@file> [--scopes ...]     提交方案切 PlanReady");
            Console.WriteLine("  plan start [taskId] [--scopes ...] [--plan-sha256 H] 方案获批后隔离工作区开工");
            Console.WriteLine("  session attach|bind-wait|switch-new                  绑定/登记等待/重置会话");
            Console.WriteLine("  gov approve-expand|reject-expand|run-parent-audit|record-parent-audit|export-report|grant-scale-waiver|retry-child|reopen-task");
            Console.WriteLine("  audit run [taskId] / audit record [taskId]           父单独立审计快捷别名");
            Console.WriteLine("  kb search|record|list|reindex                        检索与沉淀项目经验库");
            Console.WriteLine("  ext list|describe|schema|plan|run|verify|jobs        声明式受控扩展预检、幂等执行与核验");
            Console.WriteLine("  wf list|get|validate|parse|serialize|save|delete|preview|trace|skills|schema|simulate|analytics|bricks|splice|retry-step|resolve-approval|steer");
            Console.WriteLine("  brick list|get|draft|drafts                          浏览可组合 Brick 积木与提交/查看仓外草稿");
            Console.WriteLine();
        }

        if (showOps)
        {
            Console.WriteLine("Ops 运维与工具命令 (+10 工具):");
            Console.WriteLine("  open [--no-browser]                                  打开 AgentBoard 看板");
            Console.WriteLine("  collab wake <taskId> [--reason R]                    唤醒等待中的工单");
            Console.WriteLine("  repo list|add|create|update|switch|remove            管理本地登记仓库");
            Console.WriteLine("  config get|set                                       读取/修改全局用户配置");
            Console.WriteLine("  fs browse [path] / fs mkdir <parent> <name>          浏览/创建本地目录");
            Console.WriteLine("  adapter list|probe|connect|refresh-models            管理运行环境适配器");
            Console.WriteLine("  model list|save|delete                               管理适配器模型目录");
            Console.WriteLine("  tag list|create|update|delete|seed-defaults          管理树形工单标签");
            Console.WriteLine("  schedule list|create|update|delete|toggle|trigger-now|clear-warning");
            Console.WriteLine("  test queue|profiler|smart-preview|smart-generate     测试队列与智能测试分片");
            Console.WriteLine("  log recent|files|read                                查询服务端与测试日志");
            Console.WriteLine("  analytics timeline                                   查询耗时与并行度曲线");
            Console.WriteLine("  sync-env [--quiet] [--force] [--auto-start] [--hook-mode] 同步 Antigravity 环境变量");
            Console.WriteLine("  status / version / raw <tool>                        查询服务状态、版本或透传原始工具");
        }
    }

    private static void PrintTopicHelp(string topic)
    {
        switch (topic)
        {
            case "test":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard test [run] [taskId] [--preset P] [--filter F] [--target T] [--fast-slot] [--skip-conflict-precheck] [--force] [--wait|--no-wait]");
                Console.WriteLine("  agentboard test queue [runId]");
                Console.WriteLine("  agentboard test profiler [runId] [--top N]");
                Console.WriteLine("  agentboard test smart-preview [--preset P] [--changed-paths ...] [--force-full]");
                Console.WriteLine("  agentboard test smart-generate [--preset P] [--write-file] [--output-path P]");
                break;

            case "submit":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard submit [taskId] -m|--summary <s|@file> [--auto-merge true|false] [--ack] [--skip-test-check] [--walkthrough-path P] [--walkthrough-file F] [--self-review S] [--findings ...] [--unresolved ...] [--wait]");
                break;

            case "task":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard task list|get|progress|create|create-batch|update|publish|cancel|archive|commits ...");
                Console.WriteLine("  agentboard task retry <childTaskId> --from-task-id <parentId> --reason <r|@file> [--retry-mode|--workflow-retry-mode ResumeFailedStep|RestartWorkflow]");
                break;

            case "session":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard session attach <sessionId> [--adapter A] [--title T]");
                Console.WriteLine("  agentboard session bind-wait <taskId> [sessionId] [--adapter A] [--session-title T] [--wake-existing]");
                Console.WriteLine("  agentboard session switch-new <taskId>");
                break;

            case "gov":
            case "scope":
            case "audit":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard gov get [taskId]");
                Console.WriteLine("  agentboard gov check-scope [taskId] --paths <p1,p2>");
                Console.WriteLine("  agentboard gov request-expand [taskId] --paths <p1,p2> [--reason <r|@file>]   (别名: scope expand)");
                Console.WriteLine("  agentboard gov record-review [taskId] --verdict Passed|NeedsChanges|Blocked [--summary <s|@file>] [--findings ...]");
                Console.WriteLine("  agentboard gov approve-expand|reject-expand [taskId] [--pending-revision-id N] [--from-task-id <parentId>] ...");
                Console.WriteLine("  agentboard gov run-parent-audit [taskId]                                       (别名: audit run)");
                Console.WriteLine("  agentboard gov record-parent-audit [taskId] --verdict Passed|NeedsChanges|Blocked --auditor-id A [--findings ...] (别名: audit record)");
                Console.WriteLine("  agentboard gov export-report [taskId] [--output-path P] [--write-walkthrough-skeleton]");
                Console.WriteLine("  agentboard gov grant-scale-waiver [taskId] [--reason R] [--max-added-test-methods N] [--max-added-test-lines N] [--allow-unbounded]");
                Console.WriteLine("  agentboard gov retry-child <childTaskId> --from-task-id <parentId> --reason <r|@file> [-m|--summary <instruction|@file>] [--retry-mode|--workflow-retry-mode ResumeFailedStep|RestartWorkflow]");
                break;

            case "checkpoint":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard checkpoint save [taskId] [--label <text>] [--task-id <id>]");
                Console.WriteLine("  agentboard checkpoint list [taskId] [--task-id <id>]");
                Console.WriteLine("  agentboard checkpoint diff [taskId] [--from <cpId>] [--id <cpId>] [--max-bytes <N>] [--task-id <id>]");
                Console.WriteLine("  agentboard checkpoint rollback [taskId] <cpId> | --id <cpId> [--force] [--expected-fingerprint <hash>] [--if-revision <N>] [--task-id <id>]");
                break;

            case "wf":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard wf delegate [--repo <r>] --workflow <ref> [--parent-run <wfdId>] [--with k=v] [--budget-tokens N] [--budget-cost D] [--dispatch-mode managed|caller_driven] [--allow-dirty-inplace] [--wait] [--timeout S]");
                Console.WriteLine("  agentboard wf delegations [--active] [--status S] [--root-run <wfdId>] [--limit N]");
                Console.WriteLine("  agentboard wf delegate-cancel <wfdId> [--reason <r|@file>]");
                Console.WriteLine("  agentboard wf start <workflowId> [--inputs <json>] [--adapter A] [--model M]");
                Console.WriteLine("  agentboard wf status|prompt|advance|cancel <runId> [--fault-kind tool_script] ...");
                Console.WriteLine("  agentboard wf retry-step <wftId> [--step <stepId>] [--reason <r|@file>] [--if-revision N]");
                Console.WriteLine("  agentboard wf resolve-approval <wftId> --approved true|false --note <n|@file> [--approved-scopes s1,s2] [--if-revision N]");
                Console.WriteLine("  agentboard wf steer <wfdId> -m <msg|@file> [--live]");
                Console.WriteLine("  agentboard wf bricks [--layer builtin|global|repo] [--tag T] [--phase P] [--capability C]");
                Console.WriteLine("  agentboard wf validate-recipe (--recipe-file <r.json> | --batch-file <b.json>) [--allow-unapproved-drafts] [--inline-draft id=brick.yaml]");
                Console.WriteLine("  agentboard wf splice <runId> --if-graph-version <N> [--if-revision R] --op insert_after|insert_before --anchor-step <id> [--exit E] [--branch B] (--brick <ref> | --draft-id <id> --draft-sha256 <sha>) [--with k=v] [--exits k=v] --reason \"...\" --key <idem>");
                Console.WriteLine("  agentboard wf analytics [workflowId] [--run <runId>] [--include-rounds] [--carrier all|task_bound|session_local] [--limit N]");
                Console.WriteLine("  agentboard wf list|get|validate|parse|serialize|save|delete|preview|trace|skills|schema|simulate ...");
                break;

            case "brick":
            case "bricks":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard brick list [--layer builtin|global|repo] [--tag T] [--phase P] [--capability C]");
                Console.WriteLine("  agentboard brick get <brickRef>");
                Console.WriteLine("  agentboard brick draft <bareId> --yaml-file <path> [--kind brick|check_preset_proposal] [--task <id>] [--run-id <runId>]");
                Console.WriteLine("  agentboard brick drafts [--kind brick|check_preset_proposal] [--status pending|trial_approved|promoted|rejected]");
                Console.WriteLine("  agentboard brick draft-get <draftId>");
                break;

            case "wait":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard wait test <runId>");
                Console.WriteLine("  agentboard wait collab [taskId]");
                Console.WriteLine("  agentboard wait merge [taskId]");
                Console.WriteLine("  agentboard wait task <taskId>");
                Console.WriteLine("  agentboard wait wf-step <runId> <executionId>");
                Console.WriteLine("  agentboard wait wf-run <wfdId> [--timeout S]");
                break;

            case "sync-env":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard sync-env [--quiet] [--force] [--auto-start] [--hook-mode]");
                break;

            case "schema":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard schema [topic] [--role worker|orchestrator|ops] [--example] [--pretty|--text]");
                break;

            case "ext":
            case "extension":
            case "extensions":
                Console.WriteLine("用法:");
                Console.WriteLine("  agentboard ext list [--include-shadowed]");
                Console.WriteLine("  agentboard ext describe <extensionRef>");
                Console.WriteLine("  agentboard ext schema <extensionRef> [--command <cmd>]");
                Console.WriteLine("  agentboard ext plan <extensionRef> <command> [--args <json|@file>] [--input <file>] [--task <id>] [--if-revision <N>]");
                Console.WriteLine("  agentboard ext run <planId> --key <idempotencyKey>");
                Console.WriteLine("  agentboard ext verify [<jobId>] [--key <idempotencyKey>]");
                Console.WriteLine("  agentboard ext jobs [<jobId>] [--ext <ref>] [--task <id>] [--limit <N>]");
                break;

            default:
                PrintHelp(null, null);
                break;
        }
    }
}
