import { DevMindAIObservation } from "./types/core/observations";
import { DevMindAIAction } from "./types/core/actions";

export type Message = {
  sender: "user" | "assistant";
  content: string;
  timestamp: string;
  imageUrls?: string[];
  type?: "thought" | "error" | "action";
  success?: boolean;
  pending?: boolean;
  translationID?: string;
  eventID?: number;
  observation?: { payload: DevMindAIObservation };
  action?: { payload: DevMindAIAction };
};
