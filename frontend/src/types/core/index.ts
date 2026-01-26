import { DevMind AIAction } from "./actions";
import { DevMind AIObservation } from "./observations";
import { DevMind AIVariance } from "./variances";

/**
 * @deprecated Will be removed once we fully transition to v1 events
 */
export type DevMind AIParsedEvent =
  | DevMind AIAction
  | DevMind AIObservation
  | DevMind AIVariance;
