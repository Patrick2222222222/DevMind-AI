import { DevMind AIParsedEvent } from ".";
import {
  UserMessageAction,
  AssistantMessageAction,
  DevMind AIAction,
  SystemMessageAction,
  CommandAction,
  FinishAction,
  TaskTrackingAction,
} from "./actions";
import {
  AgentStateChangeObservation,
  CommandObservation,
  ErrorObservation,
  MCPObservation,
  DevMind AIObservation,
  TaskTrackingObservation,
} from "./observations";
import { StatusUpdate } from "./variances";

export const isDevMind AIEvent = (
  event: unknown,
): event is DevMind AIParsedEvent =>
  typeof event === "object" &&
  event !== null &&
  "id" in event &&
  "source" in event &&
  "message" in event &&
  "timestamp" in event;

export const isDevMind AIAction = (
  event: DevMind AIParsedEvent,
): event is DevMind AIAction => "action" in event;

export const isDevMind AIObservation = (
  event: DevMind AIParsedEvent,
): event is DevMind AIObservation => "observation" in event;

export const isUserMessage = (
  event: DevMind AIParsedEvent,
): event is UserMessageAction =>
  isDevMind AIAction(event) &&
  event.source === "user" &&
  event.action === "message";

export const isAssistantMessage = (
  event: DevMind AIParsedEvent,
): event is AssistantMessageAction =>
  isDevMind AIAction(event) &&
  event.source === "agent" &&
  (event.action === "message" || event.action === "finish");

export const isErrorObservation = (
  event: DevMind AIParsedEvent,
): event is ErrorObservation =>
  isDevMind AIObservation(event) && event.observation === "error";

export const isCommandAction = (
  event: DevMind AIParsedEvent,
): event is CommandAction => isDevMind AIAction(event) && event.action === "run";

export const isAgentStateChangeObservation = (
  event: DevMind AIParsedEvent,
): event is AgentStateChangeObservation =>
  isDevMind AIObservation(event) && event.observation === "agent_state_changed";

export const isCommandObservation = (
  event: DevMind AIParsedEvent,
): event is CommandObservation =>
  isDevMind AIObservation(event) && event.observation === "run";

export const isFinishAction = (
  event: DevMind AIParsedEvent,
): event is FinishAction =>
  isDevMind AIAction(event) && event.action === "finish";

export const isSystemMessage = (
  event: DevMind AIParsedEvent,
): event is SystemMessageAction =>
  isDevMind AIAction(event) && event.action === "system";

export const isRejectObservation = (
  event: DevMind AIParsedEvent,
): event is DevMind AIObservation =>
  isDevMind AIObservation(event) && event.observation === "user_rejected";

export const isMcpObservation = (
  event: DevMind AIParsedEvent,
): event is MCPObservation =>
  isDevMind AIObservation(event) && event.observation === "mcp";

export const isTaskTrackingAction = (
  event: DevMind AIParsedEvent,
): event is TaskTrackingAction =>
  isDevMind AIAction(event) && event.action === "task_tracking";

export const isTaskTrackingObservation = (
  event: DevMind AIParsedEvent,
): event is TaskTrackingObservation =>
  isDevMind AIObservation(event) && event.observation === "task_tracking";

export const isStatusUpdate = (event: unknown): event is StatusUpdate =>
  typeof event === "object" &&
  event !== null &&
  "status_update" in event &&
  "type" in event &&
  "id" in event;

export const isActionOrObservation = (
  event: DevMind AIParsedEvent,
): event is DevMind AIAction | DevMind AIObservation =>
  isDevMind AIAction(event) || isDevMind AIObservation(event);
