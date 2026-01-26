import { DevMindAIAction } from "#/types/core/actions";
import { DevMindAIEventType } from "#/types/core/base";
import {
  isCommandAction,
  isCommandObservation,
  isDevMindAIAction,
  isDevMindAIObservation,
} from "#/types/core/guards";
import { DevMindAIObservation } from "#/types/core/observations";

const COMMON_NO_RENDER_LIST: DevMindAIEventType[] = [
  "system",
  "agent_state_changed",
  "change_agent_state",
];

const ACTION_NO_RENDER_LIST: DevMindAIEventType[] = ["recall"];

const OBSERVATION_NO_RENDER_LIST: DevMindAIEventType[] = ["think"];

export const shouldRenderEvent = (
  event: DevMindAIAction | DevMindAIObservation,
) => {
  if (isDevMindAIAction(event)) {
    if (isCommandAction(event) && event.source === "user") {
      // For user commands, we always hide them from the chat interface
      return false;
    }

    const noRenderList = COMMON_NO_RENDER_LIST.concat(ACTION_NO_RENDER_LIST);
    return !noRenderList.includes(event.action);
  }

  if (isDevMindAIObservation(event)) {
    if (isCommandObservation(event) && event.source === "user") {
      // For user commands, we always hide them from the chat interface
      return false;
    }

    const noRenderList = COMMON_NO_RENDER_LIST.concat(
      OBSERVATION_NO_RENDER_LIST,
    );
    return !noRenderList.includes(event.observation);
  }

  return true;
};

export const hasUserEvent = (
  events: (DevMindAIAction | DevMindAIObservation)[],
) =>
  events.some((event) => isDevMindAIAction(event) && event.source === "user");
