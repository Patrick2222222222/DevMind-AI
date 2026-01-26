export type DevMindAIEventType =
  | "message"
  | "system"
  | "agent_state_changed"
  | "change_agent_state"
  | "run"
  | "read"
  | "write"
  | "edit"
  | "run_ipython"
  | "delegate"
  | "browse"
  | "browse_interactive"
  | "reject"
  | "think"
  | "finish"
  | "error"
  | "recall"
  | "mcp"
  | "call_tool_mcp"
  | "task_tracking"
  | "user_rejected";

export type DevMindAISourceType = "agent" | "user" | "environment";

interface DevMindAIBaseEvent {
  id: number;
  source: DevMindAISourceType;
  message: string;
  timestamp: string; // ISO 8601
}

export interface DevMindAIActionEvent<
  T extends DevMindAIEventType,
> extends DevMindAIBaseEvent {
  action: T;
  args: Record<string, unknown>;
}

export interface DevMindAIObservationEvent<
  T extends DevMindAIEventType,
> extends DevMindAIBaseEvent {
  cause: number;
  observation: T;
  content: string;
  extras: Record<string, unknown>;
}
