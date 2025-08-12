import { ArrowLeft, Phone, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import TabBar from "../components/TabBar";

export default function ChatInterface() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "me", text: "Hey! How are you? It's been a while." },
    { from: "other", text: "Hey bro!" },
    { from: "other", text: "I'm doing good! How about you? Hope you're doing great as well?" },
    { from: "me", text: "I'm fine brother. How is your spiritual life going on as well?" },
    { from: "me", text: "Hope you study the word of God and pray regularly?" },
    {
      from: "other",
      text: "Yeah it has been good, we thank God for his great help in my spiritual life, and yours?",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { from: "me", text: input.trim() }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="max-w-sm mx-auto bg-[#f8fbff] min-h-screen flex flex-col pb-12">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-[#eaeaea]">
        <Link to={"/followers"}>
          <div className="rounded-lg shadow-lg bg-white w-10 h-10 flex items-center justify-center">
            <ArrowLeft className="h-5 w-5 text-black" />
          </div>
        </Link>

        <div className="flex items-center space-x-3 flex-1 ml-4">
          <div className="relative">
            <div className="w-2 h-2 bg-[#0f9804] rounded-full absolute -top-0.5 -left-0.5 z-10"></div>
          </div>
          <div>
            <h2 className="font-medium text-[#1a1b23]">@oluwaseunadeoye</h2>
            <p className="text-sm text-[#919191]">Last active: 10 sec ago</p>
          </div>
        </div>

        <button className="bg-[#e8fded] hover:bg-[#e8fded]/90 text-[#0f9804] rounded-full w-10 h-10 flex items-center justify-center">
          <Phone className="h-5 w-5" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 px-4 py-6 space-y-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-end space-x-2 ${
              msg.from === "me" ? "justify-end" : ""
            }`}
          >
            {msg.from !== "me" && (
              <img
                src="/images/profile5.jpeg"
                alt="Contact"
                className="w-8 h-8 rounded-full bg-[#eaeaea]"
              />
            )}
            <div
              className={`rounded-2xl px-4 py-3 max-w-xs text-sm ${
                msg.from === "me"
                  ? "bg-[#0f9804] text-white rounded-br-md"
                  : "bg-white text-[#1a1b23] border border-[#eaeaea] rounded-bl-md"
              }`}
            >
              <p>{msg.text}</p>
            </div>
            {msg.from === "me" && (
              <img
                src="/images/image_1.jpg"
                alt="User"
                className="w-8 h-8 rounded-full bg-[#0f9804]"
              />
            )}
          </div>
        ))}
        <div ref={messagesEndRef}></div>
      </div>

      {/* Input Area */}
      <div className="bg-white px-4 py-3 border-t border-[#eaeaea] fixed bottom-12 w-full max-w-sm">
        <div className="flex items-center space-x-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Say something"
            className="flex-1 border border-[#eaeaea] rounded-full px-4 py-2 text-sm placeholder:text-[#919191] focus:border-[#0f9804] focus:ring-[#0f9804]"
          />
          <button
            onClick={sendMessage}
            className="bg-[#0f9804] hover:bg-[#0f9804]/90 text-white rounded-full w-10 h-10 flex items-center justify-center"
          >
            <Send className="h-4 w-4 text-white" />
          </button>
        </div>
      </div>

      <TabBar /> {/* TabBar component */}
    </div>
  );
}