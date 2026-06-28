import { createSignal } from "solid-js";
import "~/app.css";
import Chat from "~/components/chat";
import ChatInput from "~/components/chat-input";
import TitleCard from "~/components/title-card";
import type { Message } from "~/components/chat";

export default function Home() {
  const [messages, setMessages] = createSignal<Message[]>([]);

  async function handleSend(text: string) {
    const userMsg: Message = { role: "user", content: text };
    const updated = [...messages(), userMsg];
    setMessages(updated);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ messages: updated }),
    });

    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    const reader = res.body!.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      setMessages((prev) => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        copy[copy.length - 1] = { ...last, content: last.content + chunk };
        return copy;
      });
    }
  }

  return (
    <main class="background">
      {messages().length === 0 ? <TitleCard onSend={handleSend} /> : <Chat messages={messages()} />}
      <ChatInput onSend={handleSend} />
    </main>
  );
}
