import React, { useEffect, useRef, useState } from "react";
import {
  FaRobot,
  FaPaperPlane,
  FaBoxOpen,
  FaUndoAlt,
  FaCreditCard,
  FaTag,
  FaMapMarkerAlt,
  FaEnvelope,
  FaHeadset,
} from "react-icons/fa";

const SUPPORT_EMAIL = "r.abhisek2002@gmail.com";

const QUICK_QUESTIONS = [
  { label: "Track my order", question: "How can I track my order?" },
  { label: "Returns & refunds", question: "I need help with a return or refund." },
  { label: "Payment help", question: "I have a payment question." },
  { label: "Coupon help", question: "My coupon is not working." },
];

function getReply(message) {
  const text = message.toLowerCase();

  if (/(hello|hi|hey|good morning|good evening)/.test(text)) {
    return "Hello! Welcome to Abhira & Aura support. I can guide you with orders, delivery, returns, payments, coupons and addresses. What do you need help with?";
  }
  if (/(track|order status|where.*order|my order|delivery status|dispatch)/.test(text)) {
    return "You can check your saved purchases and current order status in My Orders. Use the Order Support card above to open My Orders. Keep your order ID handy when contacting support.";
  }
  if (/(return|refund|exchange|damaged|wrong item|defective)/.test(text)) {
    return "For a return, refund, exchange or a damaged/wrong item, email our support team with your order ID, item name and a short description. Add clear photos when the issue is about the item received. Our team will review your request and reply by email.";
  }
  if (/(payment|paid|transaction|upi|card|charge|deduct)/.test(text)) {
    return "For payment or transaction questions, please share your order ID, payment method and transaction reference by email. Do not send your UPI PIN, card number, CVV or password.";
  }
  if (/(coupon|promo|discount|offer|code)/.test(text)) {
    return "Coupon codes are checked at checkout. Make sure the code is entered correctly and that the minimum order amount, start date, expiry date and usage limit are satisfied. The offer may be paused by the store admin.";
  }
  if (/(address|pincode|pin code|change address|delivery address)/.test(text)) {
    return "You can add, edit or select a saved delivery address from Manage Addresses. Please update the address before placing your order. For an order that has already been placed, email support with your order ID.";
  }
  if (/(shipping|delivery|deliver|arrival|late|days)/.test(text)) {
    return "Delivery timing can depend on the destination and order. Check My Orders for the latest status. If the order has not moved or the expected delivery period has passed, email us with your order ID.";
  }
  if (/(contact|email|human|agent|person|support team|help)/.test(text)) {
    return "You can reach the Abhira & Aura support team at " + SUPPORT_EMAIL + ". Include your order ID (if applicable) so the team can help you faster.";
  }
  if (/(thank|thanks)/.test(text)) {
    return "You're welcome! Thank you for shopping with Abhira & Aura. Is there anything else I can help you with?";
  }
  return "I couldn't find a specific answer for that question yet. Please email " + SUPPORT_EMAIL + " with the details and your order ID (if applicable). Our support team can review it directly.";
}

export default function HelpSupportChatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hi there! 👋 I'm the Abhira & Aura Support Assistant. Ask me about orders, delivery, returns, payments, coupons or account addresses.",
    },
  ]);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  function sendMessage(value = draft) {
    const clean = String(value || "").trim();
    if (!clean) return;
    const reply = getReply(clean);
    setMessages((current) => [
      ...current,
      { id: Date.now(), sender: "user", text: clean },
      { id: Date.now() + 1, sender: "bot", text: reply },
    ]);
    setDraft("");
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-700/80 bg-[#111c2e] shadow-xl shadow-black/10">
      <header className="flex items-center justify-between gap-3 border-b border-slate-700/80 bg-gradient-to-r from-blue-600/20 to-cyan-500/10 px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-500/15 text-xl text-blue-300"><FaRobot /></span>
          <div className="min-w-0">
            <h2 className="truncate font-bold text-white">Abhira & Aura Assistant</h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400"><span className="h-2 w-2 rounded-full bg-emerald-400"></span> Instant automated help</p>
          </div>
        </div>
        <span className="hidden rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-300 sm:inline-flex">SUPPORT CHAT</span>
      </header>

      <div className="max-h-[390px] min-h-[260px] space-y-4 overflow-y-auto bg-[#0b1423] px-3 py-4 sm:px-5" aria-live="polite" aria-label="Support chat messages">
        {messages.map((message) => (
          <div key={message.id} className={"flex " + (message.sender === "user" ? "justify-end" : "justify-start")}>
            <div className={"max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[80%] " + (message.sender === "user" ? "rounded-br-md bg-blue-600 text-white" : "rounded-bl-md border border-slate-700 bg-[#172438] text-slate-200")}>
              {message.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-slate-700/80 bg-[#111c2e] p-3 sm:p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Suggested questions</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((item) => (
            <button key={item.label} type="button" onClick={() => sendMessage(item.question)} className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-blue-200">
              {item.label}
            </button>
          ))}
        </div>

        <form onSubmit={(event) => { event.preventDefault(); sendMessage(); }} className="flex min-w-0 items-center gap-2">
          <label className="sr-only" htmlFor="support-chat-message">Type your support question</label>
          <input
            id="support-chat-message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type your question..."
            maxLength={500}
            className="h-12 min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#0b1423] px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10"
          />
          <button type="submit" disabled={!draft.trim()} aria-label="Send message" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"><FaPaperPlane /></button>
        </form>

        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-slate-700/70 bg-slate-900/50 p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-400"><FaHeadset className="shrink-0 text-blue-300" /> Need a person? Email our support team.</div>
          <a href={"mailto:" + SUPPORT_EMAIL + "?subject=" + encodeURIComponent("Abhira & Aura Support Request")} className="inline-flex items-center gap-2 break-all text-xs font-bold text-blue-300 hover:text-blue-200"><FaEnvelope /> {SUPPORT_EMAIL}</a>
        </div>
        <p className="mt-3 text-center text-[11px] leading-5 text-slate-500">This assistant provides instant guidance. For account-specific decisions, our support team will review your email.</p>
      </div>
    </section>
  );
}
