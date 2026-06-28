import { For, createEffect } from "solid-js";
import ChatBubble from "./chat-bubble";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatProps {
  messages: Message[];
}

export default function Chat(props: ChatProps) {
  let scrollRef: HTMLDivElement | undefined;

  createEffect(() => {
    if (scrollRef) {
      scrollRef.scrollTop = scrollRef.scrollHeight;
    }
  });

  return (
    <div class="chat" ref={scrollRef}>
      <div class="chat__list">
        <For each={props.messages}>
          {(msg) => <ChatBubble message={msg} />}
        </For>
      </div>
    </div>
  );
}
