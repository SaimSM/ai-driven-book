"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

// Define a type for the message
interface Message {
  text: string;
  sender: "user" | "bot";
  context?: string; // To hold the selected text
}

export function Chatbot({ selectedText, onClearSelectedText }: { selectedText: string, onClearSelectedText: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedText) {
      setIsOpen(true);
    }
  }, [selectedText]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      onClearSelectedText();
    }
  };

  const handleSendMessage = async () => {
    if (inputValue.trim() === "") return;

    const userMessage: Message = { text: inputValue, sender: "user" };
    if (selectedText) {
      userMessage.context = selectedText;
    }

    setMessages([...messages, userMessage]);
    setInputValue("");
    setError(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: inputValue,
          session_id: "123", // In a real app, you'd generate a unique session ID
          context: selectedText,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get a response from the chatbot.");
      }

      const data = await response.json();
      const botMessage: Message = { text: data.response, sender: "bot" };
      setMessages((prevMessages) => [...prevMessages, botMessage]);

    } catch (error) {
      console.error("Chatbot error:", error);
      setError("Sorry, I'm having trouble connecting. Please try again later.");
    } finally {
        onClearSelectedText();
    }
  };

  return (
    <>
      <Button
        onClick={toggleChat}
        className="fixed bottom-8 right-8 rounded-full w-16 h-16"
      >
        Chat
      </Button>
      {isOpen && (
        <div className="fixed bottom-28 right-8 bg-white shadow-lg rounded-lg w-80 h-96 flex flex-col">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-lg">AI Book Assistant</h3>
          </div>
          <div className="flex-grow p-4 overflow-y-auto">
            {selectedText && (
              <div className="mb-2 p-2 bg-yellow-100 border border-yellow-300 rounded-lg">
                <p className="font-semibold text-sm">You selected this text:</p>
                <p className="text-sm italic">"{selectedText}"</p>
              </div>
            )}
            {messages.map((message, index) => (
              <div
                key={index}
                className={`mb-2 ${
                  message.sender === "user" ? "text-right" : "text-left"
                }`}
              >
                {message.context && (
                    <p className="text-xs text-gray-500 mb-1">{`Context: "${message.context}"`}</p>
                )}
                <span
                  className={`inline-block p-2 rounded-lg ${
                    message.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {message.text}
                </span>
              </div>
            ))}
            {error && (
              <div className="text-red-500 text-sm text-center mt-2">{error}</div>
            )}
          </div>
          <div className="p-4 border-t flex">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage();
                }
              }}
              placeholder="Ask a question..."
              className="flex-grow"
            />
            <Button onClick={handleSendMessage} className="ml-2">
              Send
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
