import { DevMind AIAction } from "#/types/core/actions";
import { DevMind AIEventType } from "#/types/core/base";
import {
  isCommandAction,
  isCommandObservation,
  isDevMind AIAction,
  isDevMind AIObservation,
} from "#/types/core/guards";
import { DevMind AIObservation } from "#/types/core/observations";

const COMMON_NO_RENDER_LIST: DevMind AIEventType[] = [
  "system",
  "agent_state_changed",
  "change_agent_state",
];

const ACTION_NO_RENDER_LIST: DevMind AIEventType[] = ["recall"];

const OBSERVATION_NO_RENDER_LIST: DevMind AIEventType[] = ["think"];

export const shouldRenderEvent = (
  event: DevMind AIAction | DevMind AIObservation,
) => {
  if (isDevMind AIAction(event)) {
    if (isCommandAction(event) && event.source === "user") {
      // For user commands, we always hide them from the chat interface
      return false;
    }

    const noRenderList = COMMON_NO_RENDER_LIST.concat(ACTION_NO_RENDER_LIST);
    return !noRenderList.includes(event.action);
  }

  if (isDevMind AIObservation(event)) {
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
  events: (DevMind AIAction | DevMind AIObservation)[],
) =>
  events.some((event) => isDevMind AIAction(event) && event.source === "user");
