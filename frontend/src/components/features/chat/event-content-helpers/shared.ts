import { DevMind AIAction } from "#/types/core/actions";
import { DevMind AIObservation } from "#/types/core/observations";

export const MAX_CONTENT_LENGTH = 1000;

export const getDefaultEventContent = (
  event: DevMind AIAction | DevMind AIObservation,
): string => `\`\`\`json\n${JSON.stringify(event, null, 2)}\n\`\`\``;
