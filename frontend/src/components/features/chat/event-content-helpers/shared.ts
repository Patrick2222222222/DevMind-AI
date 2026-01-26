import { DevMindAIAction } from "#/types/core/actions";
import { DevMindAIObservation } from "#/types/core/observations";

export const MAX_CONTENT_LENGTH = 1000;

export const getDefaultEventContent = (
  event: DevMindAIAction | DevMindAIObservation,
): string => `\`\`\`json\n${JSON.stringify(event, null, 2)}\n\`\`\``;
