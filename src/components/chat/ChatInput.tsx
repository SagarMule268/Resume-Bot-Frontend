import { Send } from "lucide-react";
import { useState } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean
}

export default function ChatInput({
  onSend,
  disabled = false
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!message.trim()) {
      return;
    }
    onSend(message.trim());
    console.log(message);

    setMessage("");
  }

  return (
    <div className="absolute bottom-6 left-0 right-0 px-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-3xl items-end gap-3 rounded-[24px] border border-gray-700/60 bg-gray-800/90 p-2 shadow-2xl ring-1 ring-black/5 transition-all focus-within:ring-4 focus-within:ring-indigo-500/20 focus-within:border-indigo-500/50 backdrop-blur-2xl"
      >
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();

              if (!message.trim()) {
                return;
              }

              onSend(message.trim());
              setMessage("");
            }
          }}
          placeholder="Ask something to start conversation..."
          rows={1}
          disabled={disabled}
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500"
        />

        <button
          type="submit"
          disabled={disabled || !message.trim()}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md transition-all hover:bg-indigo-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:bg-gray-700 disabled:text-gray-400"
        >
          <Send size={20} className={message.trim() ? "translate-x-0.5 -translate-y-0.5 transition-transform" : ""} />
        </button>
      </form>


    </div>
  );
}