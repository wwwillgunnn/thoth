import "~/components/components.css";
import type { Message } from "./chat";

interface ChatBubbleProps {
  message: Message;
}

export default function ChatBubble(props: ChatBubbleProps) {
  const isUser = () => props.message.role === "user";

  return (
    <div
      class={`chat-bubble ${isUser() ? "chat-bubble--user" : "chat-bubble--thoth"}`}
    >
      <div class="chat-bubble__avatar">
        {isUser() ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="color: var(--icon-gold);"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        )}
      </div>
      <div class="chat-bubble__content">
        {/* <span class="chat-bubble__sender">{isUser() ? "You" : "Thoth"}</span> */}
        <p>{props.message.content}</p>
      </div>
    </div>
  );
}
