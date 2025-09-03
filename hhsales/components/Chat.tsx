"use client";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

export default function Chat() {
  const [messages, setMessages] = useState<{role: "user"|"assistant"; content: string}[]>([
    {
      role: "assistant",
      content: "Hi! I’m your Home Hardware assistant. Need a deck bundle? Tell me length × width, joist spacing, wood/composite, railing, and stairs.",
    },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length]);

  async function send() {
    const text = input.trim();
    if (!text) return;
    setInput("");
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: next }),
    });

    const reader = res.body?.getReader();
    if (!reader) return;

    let acc = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      acc += new TextDecoder().decode(value);
      const parts = acc.split("\n\n");
      for (let i = 0; i < parts.length - 1; i++) {
        try {
          const msg = JSON.parse(parts[i]);
          setMessages((m) => [...m, { role: "assistant", content: msg.delta ?? msg.content }]);
        } catch {}
      }
      acc = parts[parts.length - 1];
    }
  }

  return (
    <div className="rounded-2xl border bg-white shadow-sm">
      <div ref={listRef} className="h-[60vh] space-y-3 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "assistant" ? "text-left" : "text-right"}>
            <div className={
              "inline-block max-w-[80%] rounded-2xl px-4 py-2 " +
              (m.role === "assistant" ? "bg-neutral-100" : "bg-blue-100")
            }>
              {m.content}
            </div>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); send(); }}
        className="flex gap-2 border-t p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 rounded-xl border px-3 py-2 outline-none"
          placeholder="Type your message…"
        />
        <button className="rounded-xl border bg-blue-600 px-4 py-2 text-white">
          <Send className="inline h-4 w-4" />
        </button>
      </form>
    </div>
  );
}