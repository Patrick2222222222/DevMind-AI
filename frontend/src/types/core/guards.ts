import { DevMindAIParsedEvent } from ".";
import {
  UserMessageAction,
  AssistantMessageAction,
  DevMindAIAction,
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
  DevMindAIObservation,
  TaskTrackingObservation,
} from "./observations";
import { StatusUpdate } from "./variances";

export const isDevMindAIEvent = (
  event: unknown,
): event is DevMindAIParsedEvent =>
  typeof event === "object" &&
  event !== null &&
  "id" in event &&
  "source" in event &&
  "message" in event &&
  "timestamp" in event;

export const isDevMindAIAction = (
  event: DevMindAIParsedEvent,
): event is DevMindAIAction => "action" in event;

export const isDevMindAIObservation = (
  event: DevMindAIParsedEvent,
): event is DevMindAIObservation => "observation" in event;

export const isUserMessage = (
  event: DevMindAIParsedEvent,
): event is UserMessageAction =>
  isDevMindAIAction(event) &&
  event.source === "user" &&
  event.action === "message";

export const isAssistantMessage = (
  event: DevMindAIParsedEvent,
): event is AssistantMessageAction =>
  isDevMindAIAction(event) &&
  event.source === "agent" &&
  (event.action === "message" || event.action === "finish");

export const isErrorObservation = (
  event: DevMindAIParsedEvent,
): event is ErrorObservation =>
  isDevMindAIObservation(event) && event.observation === "error";

export const isCommandAction = (
  event: DevMindAIParsedEvent,
): event is CommandAction => isDevMindAIAction(event) && event.action === "run";

export const isAgentStateChangeObservation = (
  event: DevMindAIParsedEvent,
): event is AgentStateChangeObservation =>
  isDevMindAIObservation(event) && event.observation === "agent_state_changed";

export const isCommandObservation = (
  event: DevMindAIParsedEvent,
): event is CommandObservation =>
  isDevMindAIObservation(event) && event.observation === "run";

export const isFinishAction = (
  event: DevMindAIParsedEvent,
): event is FinishAction =>
  isDevMindAIAction(event) && event.action === "finish";

export const isSystemMessage = (
  event: DevMindAIParsedEvent,
): event is SystemMessageAction =>
  isDevMindAIAction(event) && event.action === "system";

export const isRejectObservation = (
  event: DevMindAIParsedEvent,
): event is DevMindAIObservation =>
  isDevMindAIObservation(event) && event.observation === "user_rejected";

export const isMcpObservation = (
  event: DevMindAIParsedEvent,
): event is MCPObservation =>
  isDevMindAIObservation(event) && event.observation === "mcp";

export const isTaskTrackingAction = (
  event: DevMindAIParsedEvent,
): event is TaskTrackingAction =>
  isDevMindAIAction(event) && event.action === "task_tracking";

export const isTaskTrackingObservation = (
  event: DevMindAIParsedEvent,
): event is TaskTrackingObservation =>
  isDevMindAIObservation(event) && event.observation === "task_tracking";

export const isStatusUpdate = (event: unknown): event is StatusUpdate =>
  typeof event === "object" &&
  event !== null &&
  "status_update" in event &&
  "type" in event &&
  "id" in event;

export const isActionOrObservation = (
  event: DevMindAIParsedEvent,
): event is DevMindAIAction | DevMindAIObservation =>
  isDevMindAIAction(event) || isDevMindAIObservation(event);
