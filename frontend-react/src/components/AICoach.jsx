
import { useState, useEffect, useRef } from "react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  MessageCircle,
} from "lucide-react";

import { getActivities } from "../utils/activityStorage";

const suggestedQuestions = [
  "Suggest a workout",
  "Help me set fitness goals",
  "Show my progress",
  "How can I stay motivated?",
];

const initialMessages = [
  {
    role: "coach",
    text: "Hi there! 👋 I'm your FitQuest Coach. How can I help you with your fitness journey today?",
  },
];

// Temporary rule-based responses.
// Replace this function with the AI backend API later.
function getCoachResponse(question) {
  const text = question.toLowerCase();

  if (
    text.includes("progress") ||
    text.includes("statistics")
  ) {
    const activities = getActivities();

    const minutes = activities.reduce(
      (sum, activity) => sum + activity.duration,
      0
    );

    const calories = activities.reduce(
      (sum, activity) => sum + activity.calories,
      0
    );

    if (activities.length === 0) {
      return "You haven't logged any workouts yet. Head over to your Activity Tracker and record your first activity!";
    }

    return `Here's your fitness progress! 🎉

You've logged ${activities.length} workouts, completed ${minutes} active minutes and recorded ${calories} calories burned.

Keep up the great work!`;
  }

  if (text.includes("goal")) {
    return "Start with small, achievable goals! Try scheduling a few comfortable workouts each week and gradually increase your activity as your fitness improves.";
  }

  if (
    text.includes("workout") ||
    text.includes("exercise")
  ) {
    return `Here's a simple beginner workout idea:

• 5 minutes of gentle warm-up
• 10 minutes of comfortable walking
• 5 minutes of easy stretching

Adjust the intensity to your fitness level and take breaks whenever needed.`;
  }

  if (
    text.includes("motivation") ||
    text.includes("motivated")
  ) {
    return "Remember, progress takes time! 🌱 Focus on consistency rather than perfection. Celebrate small achievements and choose activities you genuinely enjoy.";
  }

  if (
    text.includes("water") ||
    text.includes("hydration")
  ) {
    return "Stay hydrated throughout the day, especially before, during and after exercise. Your hydration needs depend on your activity level and environment.";
  }

  if (
    text.includes("rest") ||
    text.includes("recovery")
  ) {
    return "Recovery is an important part of fitness. Allow yourself enough rest, get sufficient sleep and avoid pushing through pain.";
  }

  if (
    text.includes("hello") ||
    text.includes("hi")
  ) {
    return "Hello! 😊 I'm here to help you with workouts, fitness goals, motivation and tracking your progress.";
  }

  return "I can help you with workout ideas, fitness goals, motivation and your recorded activity progress. Try asking me about one of these topics!";
}

export default function AICoach() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const sendMessage = (question) => {
    const message = question.trim();

    if (!message || isTyping) return;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: message,
      },
    ]);

    setInput("");
    setIsTyping(true);

    timerRef.current = setTimeout(() => {
      const response = getCoachResponse(message);

      setMessages((previous) => [
        ...previous,
        {
          role: "coach",
          text: response,
        },
      ]);

      setIsTyping(false);
    }, 700);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="ai-coach-widget">
      {isOpen && (
        <section
          className="coach-window"
          aria-label="FitQuest AI Coach"
        >
          <header className="coach-header">
            <div className="coach-avatar">
              <Bot size={25} />
            </div>

            <div className="coach-header-info">
              <h3>FitQuest AI Coach</h3>

              <p>
                <span className="coach-status-dot" />
                Your fitness companion
              </p>
            </div>

            <button
              className="coach-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI Coach"
            >
              <X size={22} />
            </button>
          </header>

          <div
            className="coach-messages"
            role="log"
            aria-live="polite"
          >
            <div className="coach-intro">
              <Sparkles size={14} />
              Your fitness journey starts here
            </div>

            {messages.map((message, index) => (
              <div
                className={`coach-message ${message.role}`}
                key={index}
              >
                {message.role === "coach" && (
                  <div className="message-avatar">
                    <Bot size={17} />
                  </div>
                )}

                <div className="message-bubble">
                  {message.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="coach-suggestions">
                <p>Try asking me:</p>

                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => sendMessage(question)}
                    disabled={isTyping}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {isTyping && (
              <div className="coach-message coach">
                <div className="message-avatar">
                  <Bot size={17} />
                </div>

                <div
                  className="typing-indicator"
                  aria-label="Coach is typing"
                >
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            className="coach-input-form"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Ask your coach..."
              aria-label="Message your coach"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
            />

            <button
              type="submit"
              className="coach-send"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>

          <div className="coach-disclaimer">
            Demo assistant · General fitness guidance only
          </div>
        </section>
      )}

      <button
        className="coach-floating-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI Coach" : "Open AI Coach"}
        aria-expanded={isOpen}
        title="FitQuest AI Coach"
      >
        {isOpen ? (
          <X size={28} />
        ) : (
          <MessageCircle size={28} />
        )}
      </button>
    </div>
  );
}
