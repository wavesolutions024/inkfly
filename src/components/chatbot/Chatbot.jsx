import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LuMessageCircle, LuSend, LuX } from "react-icons/lu";
import "./Chatbot.scss";

const quickQuestions = [
  "What services do you offer?",
  "How much does a tattoo cost?",
  "How do I book an appointment?",
  "Where is the studio?",
];

const answers = [
  {
    matches: ["price", "cost", "estimate", "how much"],
    text: "Use our price calculator for an initial estimate. The final price depends on your design and other details, and the studio will confirm it.",
    link: { to: "/price-calculator", label: "Open price calculator" },
  },
  {
    matches: ["book", "appointment", "schedule"],
    text: "You can request an appointment using the form on our home page, or contact the studio directly.",
    link: { to: "/#appointment", label: "Go to appointment form" },
  },
  {
    matches: ["where", "address", "location", "direction", "visit"],
    text: "We are at Servey, 207/3, Shop no, B/5, Kaspate Wasti Rd, opposite Dhanraj Park, Vishnu Dev Nagar, Wakad, Pimpri-Chinchwad, Pune, Maharashtra 411057.",
    link: {
      href: "https://maps.google.com/?q=InkFly+Tattoo+Wakad+Pune",
      label: "View studio location",
    },
  },
  {
    matches: ["contact", "call", "phone", "email", "whatsapp", "reach"],
    text: "Call or WhatsApp us at +91 96070 09494, or email inkflytattoo@gmail.com.",
    link: { to: "/contact", label: "See contact details" },
  },
  {
    matches: [
      "service",
      "services",
      "tattoo",
      "piercing",
      "cover-up",
      "cover up",
      "fine line",
      "design",
      "consultation",
    ],
    text: "We offer tattoo design and consultation, fine-line, tribal, geometric and mandala tattoos, modifications, cover-ups, and piercings.",
    link: { to: "/#services", label: "Explore our services" },
  },
];

const getAnswer = (question) => {
  const normalizedQuestion = question.toLowerCase();
  const answer = answers.find(({ matches }) =>
    matches.some((match) => normalizedQuestion.includes(match)),
  );

  return (
    answer ?? {
      text: "I can help with services, pricing, appointments, and directions. For anything else, please contact the studio.",
      link: { to: "/contact", label: "Contact the studio" },
    }
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]);
  const inputRef = useRef(null);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    const messageList = messagesRef.current;
    if (messageList) messageList.scrollTop = messageList.scrollHeight;
  }, [messages]);

  const sendMessage = (question) => {
    const text = question.trim();
    if (!text) return;

    const answer = getAnswer(text);
    setMessages((currentMessages) => [
      ...currentMessages,
      { id: currentMessages.length, role: "user", text },
      { id: currentMessages.length + 1, role: "assistant", ...answer },
    ]);
    setDraft("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(draft);
  };

  return (
    <div className="chatbot_widget">
      {isOpen && (
        <section
          className="chatbot_panel"
          id="inkfly-chat-panel"
          aria-label="Inkfly FAQ chat"
        >
          <div className="chatbot_header">
            <div>
              <h2>Inkfly Assistant</h2>
              <p>Ask us about the studio</p>
            </div>
            <button
              className="chatbot_close"
              type="button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
            >
              <LuX aria-hidden="true" />
            </button>
          </div>

          <div
            className="chatbot_messages"
            ref={messagesRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            <p className="chatbot_greeting">
              Hi! I can help with services, pricing, bookings, and directions.
            </p>
            {messages.map((message) => (
              <div
                className={`chatbot_message chatbot_message_${message.role}`}
                key={message.id}
              >
                <p>{message.text}</p>
                {message.link && (
                  <Link
                    className="chatbot_answer_link"
                    to={message.link.to}
                  >
                    {message.link.label}
                  </Link>
                )}
                {message.href && (
                  <a
                    className="chatbot_answer_link"
                    href={message.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {message.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          {messages.length === 0 && (
            <div
              className="chatbot_quick_questions"
              aria-label="Suggested questions"
            >
              {quickQuestions.map((question) => (
                <button
                  type="button"
                  key={question}
                  onClick={() => sendMessage(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <form className="chatbot_form" onSubmit={handleSubmit}>
            <label
              className="chatbot_visually_hidden"
              htmlFor="chatbot-message"
            >
              Ask Inkfly a question
            </label>
            <input
              id="chatbot-message"
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type your question..."
              autoComplete="off"
            />
            <button
              className="chatbot_send"
              type="submit"
              aria-label="Send message"
              disabled={!draft.trim()}
            >
              <LuSend aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        className="chatbot_toggle"
        type="button"
        aria-label={isOpen ? "Close Inkfly chat" : "Chat with Inkfly"}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "inkfly-chat-panel" : undefined}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? (
          <LuX aria-hidden="true" />
        ) : (
          <LuMessageCircle aria-hidden="true" />
        )}
      </button>
    </div>
  );
};

export default Chatbot;
