"use client";

import { useState } from "react";
import { Clock, Loader2, MapPin, Send } from "lucide-react";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const inputClass =
  "h-9.5 rounded-lg border-slate-200 bg-slate-50/50 text-sm focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400";

const INITIAL = { name: "", email: "", subject: "", message: "", website: "" };

const INFO = [
  { icon: MapPin, title: "Location", text: "Chattogram, Bangladesh" },
  { icon: Clock, title: "Response time", text: "We usually reply within 1–2 working days." },
];

const ContactContent = () => {
  const [form, setForm] = useState(INITIAL);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.name.trim().length < 2) return toast.error("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return toast.error("Please enter a valid email address.");
    }
    if (form.message.trim().length < 10) {
      return toast.error("Your message must be at least 10 characters.");
    }

    setIsSending(true);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(json?.errors?.[0] ?? json?.message ?? "Failed to send your message.");
      }

      toast.success("Message sent! We'll get back to you soon.");
      setForm(INITIAL);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send your message.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="bg-white py-12 sm:py-16 dark:bg-[#0B0F17]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="space-y-4">
          {INFO.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-teal-900/10 bg-card p-5 dark:border-white/10"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-2xl border border-teal-900/10 bg-card p-5 sm:p-6 lg:col-span-2 dark:border-white/10"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-xs sm:text-sm">Name</Label>
              <Input id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" className={inputClass} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs sm:text-sm">Email</Label>
              <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" className={inputClass} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="subject" className="text-xs sm:text-sm">Subject (optional)</Label>
            <Input id="subject" name="subject" value={form.subject} onChange={handleChange} className={inputClass} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="message" className="text-xs sm:text-sm">Message</Label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm outline-none transition-colors focus-visible:border-green-600 focus-visible:ring-2 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400"
            />
          </div>

          {/* honeypot: মানুষের চোখে পড়ে না */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
            </label>
          </div>

          <button
            type="submit"
            disabled={isSending}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 dark:from-teal-700 dark:to-emerald-600"
          >
            {isSending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactContent;