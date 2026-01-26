export type DevMind AIEventType =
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

export type DevMind AISourceType = "agent" | "user" | "environment";

interface DevMind AIBaseEvent {
  id: number;
  source: DevMind AISourceType;
  message: string;
  timestamp: string; // ISO 8601
}

export interface DevMind AIActionEvent<
  T extends DevMind AIEventType,
> extends DevMind AIBaseEvent {
  action: T;
  args: Record<string, unknown>;
}

export interface DevMind AIObservationEvent<
  T extends DevMind AIEventType,
> extends DevMind AIBaseEvent {
  cause: number;
  observation: T;
  content: string;
  extras: Record<string, unknown>;
}
