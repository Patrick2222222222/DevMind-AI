import { useParams } from "react-router";
import { useConfig } from "#/hooks/query/use-config";
import { useUserConversation } from "#/hooks/query/use-user-conversation";

const APP_TITLE_OSS = "DevMind AI";
const APP_TITLE_SAAS = "DevMind AI Cloud";

/**
 * Hook that returns the appropriate document title based on APP_MODE and current route.
 * - For conversation pages: "Conversation Title | DevMind AI" or "Conversation Title | DevMind AI Cloud"
 * - For other pages: "DevMind AI" or "DevMind AI Cloud"
 */
export const useAppTitle = () => {
  const { data: config } = useConfig();
  const { conversationId } = useParams<{ conversationId: string }>();
  const { data: conversation } = useUserConversation(conversationId ?? null);

  const appTitle = config?.APP_MODE === "oss" ? APP_TITLE_OSS : APP_TITLE_SAAS;
  const conversationTitle = conversation?.title;

  if (conversationId && conversationTitle) {
    return `${conversationTitle} | ${appTitle}`;
  }

  return appTitle;
};
