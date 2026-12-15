export interface WorkflowInputSpec {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description?: string;
}

function stripYamlQuotes(raw: string): string {
  const s = raw.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function stripInlineYamlComment(raw: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === "#" && !inSingle && !inDouble && (i === 0 || /\s/.test(raw[i - 1]))) {
      return raw.slice(0, i).trim();
    }
  }
  return raw.trim();
}

export function parseWorkflowInputsFromYaml(yamlContent?: string | null): WorkflowInputSpec[] {
  if (!yamlContent) return [];
  const lines = yamlContent.replace(/\r\n/g, "\n").split("\n");
  const result: WorkflowInputSpec[] = [];

  let inInputsBlock = false;
  let inputsIndent = -1;
  let currentIndent = -1;
  let current: WorkflowInputSpec | null = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const indent = rawLine.length - rawLine.trimStart().length;

    if (!inInputsBlock) {
      if (indent === 0 && /^inputs\s*:\s*(#.*)?$/.test(trimmed)) {
        inInputsBlock = true;
        inputsIndent = indent;
      }
      continue;
    }

    if (indent <= inputsIndent) break;

    const cleanLine = stripInlineYamlComment(trimmed);
    const kvIdx = cleanLine.indexOf(":");
    if (kvIdx <= 0) continue;
    const key = cleanLine.slice(0, kvIdx).trim();
    const val = cleanLine.slice(kvIdx + 1).trim();

    if (current === null || indent <= currentIndent) {
      if (current) result.push(current);
      currentIndent = indent;
      current = {
        name: stripYamlQuotes(key),
        type: "string",
        required: false,
        defaultValue: val ? stripYamlQuotes(val) : undefined,
      };
    } else if (current) {
      if (key === "type" && val) current.type = stripYamlQuotes(val);
      else if (key === "required") current.required = val.toLowerCase() === "true";
      else if (key === "default" && val !== "null" && val !== "~") current.defaultValue = stripYamlQuotes(val);
      else if (key === "description" && val) current.description = stripYamlQuotes(val);
    }
  }

  if (current) result.push(current);
  return result;
}

export function formatShortWorkflowRef(workflowId?: string | null): string {
  if (!workflowId) return "";
  return workflowId.replace(/^(builtin|global|repo):/i, "");
}

export function getStepStatusStyle(status: string): {
  icon: string;
  label: string;
  color: string;
  bg: string;
} {
  switch (status) {
    case "Completed":
    case "Done":
      return { icon: "✓", label: "已完成", color: "#16a34a", bg: "#16a34a1a" };
    case "Running":
      return { icon: "●", label: "执行中", color: "#3b82f6", bg: "#3b82f61a" };
    case "WaitingApproval":
      return { icon: "⏳", label: "待审批", color: "#d97706", bg: "#f59e0b22" };
    case "Failed":
      return { icon: "✕", label: "失败", color: "#ef4444", bg: "#ef44441a" };
    case "Cancelled":
      return { icon: "⊘", label: "已中止", color: "#64748b", bg: "#64748b1a" };
    default:
      return { icon: "○", label: "待执行", color: "#64748b", bg: "transparent" };
  }
}
