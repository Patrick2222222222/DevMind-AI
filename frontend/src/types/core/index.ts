import { DevMindAIAction } from "./actions";
import { DevMindAIObservation } from "./observations";
import { DevMindAIVariance } from "./variances";

/**
 * @deprecated Will be removed once we fully transition to v1 events
 */
export type DevMindAIParsedEvent =
  | DevMindAIAction
  | DevMindAIObservation
  | DevMindAIVariance;
