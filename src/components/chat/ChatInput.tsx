import { Send } from "lucide-react";
import { useState } from "react";

interface ChatInputProps {
  onSend:(message: string) => void;
  disabled?:boolean
}

export default function ChatInput({
  onSend,
  disabled=false
}:ChatInputProps) {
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
    <div className="border-t border-gray-800 bg-gray-950 p-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-4xl items-end gap-3 rounded-2xl border border-gray-700 bg-gray-900 p-2"
      >
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask something about your resume..."
          rows={1}
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500"
        />

        <button
          type="submit"
          disabled={!message.trim()}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-gray-950 transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send size={18} />
        </button>
      </form>

      <p className="mt-2 text-center text-xs text-gray-600">
        AI can make mistakes. Verify important information.
      </p>
    </div>
  );
}