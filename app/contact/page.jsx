"use client";
import { useState } from "react";
import {
  Mail,
  User,
  MessageCircle,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  // Removed Rent Now button logic
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  // Removed handleRentNow

  return (
    <div className="max-w-xl mx-auto py-16 px-4 md:px-0 animate-fadein">
      <h1 className="text-4xl font-bold mb-6 rentify-gradient text-center">
        Contact Us
      </h1>
      <div className="bg-white/90 dark:bg-neutral-900/90 rounded-3xl shadow-2xl p-8 md:p-12 border border-primary/10 backdrop-blur-xl">
        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="relative">
            <label className="mb-1 font-semibold text-primary flex items-center gap-2">
              <User className="w-5 h-5" /> Name
            </label>
            <input
              type="text"
              required
              className="w-full px-5 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary/60 bg-white dark:bg-neutral-800 text-lg shadow-sm transition"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your full name"
            />
          </div>
          <div className="relative">
            <label className="mb-1 font-semibold text-primary flex items-center gap-2">
              <Mail className="w-5 h-5" /> Email
            </label>
            <input
              type="email"
              required
              className="w-full px-5 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary/60 bg-white dark:bg-neutral-800 text-lg shadow-sm transition"
              value={form.email}
              onChange={(e) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
              placeholder="you@email.com"
            />
          </div>
          <div className="relative">
            <label className="mb-1 font-semibold text-primary flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> Message
            </label>
            <textarea
              required
              className="w-full px-5 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary/60 bg-white dark:bg-neutral-800 text-lg shadow-sm transition"
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm((f) => ({ ...f, message: e.target.value }))
              }
              placeholder="Type your message here..."
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full px-8 py-3 text-lg font-bold rentify-gradient-btn text-white shadow-xl hover:scale-105 hover:shadow-2xl transition-all border-0 flex items-center justify-center gap-2"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <Loader2 className="animate-spin w-5 h-5" />
            ) : null}
            {status === "loading" ? "Sending..." : "Send Message"}
          </button>
          {status === "success" && (
            <div className="flex flex-col items-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-green-600 font-semibold justify-center">
                <CheckCircle2 className="w-5 h-5" /> Message sent! We'll get
                back to you soon.
              </div>
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 text-red-600 font-semibold mt-2 justify-center">
              <XCircle className="w-5 h-5" /> Something went wrong. Please try
              again.
            </div>
          )}
        </form>
      </div>
      <style jsx global>{`
        .rentify-gradient {
          background: linear-gradient(90deg, #6b7280 0%, #374151 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-fill-color: transparent;
        }
        .rentify-gradient-btn {
          background: linear-gradient(90deg, #6b7280 0%, #374151 100%);
        }
        .animate-fadein {
          animation: fadein 1s;
        }
        @keyframes fadein {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
