"use client";
import axios from "axios";
import { useState } from "react";
// Import professional icons
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  Send,
  CheckCircle2,
  Loader2,
  ChevronRight,
} from "lucide-react";

const contactInfo = [
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Location",
    details: ["Kathmandu, Nepal", "Online Worldwide"],
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email",
    details: ["info@passtheexcellence.com", "support@passtheexcellence.com"],
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Phone",
    details: ["+977 9800000000", "+977 9811111111"],
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Hours",
    details: ["Sun - Fri: 6AM - 9PM", "Sat: 8AM - 6PM"],
  },
];

const socialLinks = [
  {
    name: "Facebook",
    icon: <Facebook className="w-5 h-5" />,
    href: "#",
    color: "hover:bg-blue-600",
  },
  {
    name: "Instagram",
    icon: <Instagram className="w-5 h-5" />,
    href: "#",
    color: "hover:bg-pink-600",
  },
  {
    name: "YouTube",
    icon: <Youtube className="w-5 h-5" />,
    href: "#",
    color: "hover:bg-red-600",
  },
  {
    name: "WhatsApp",
    icon: <MessageCircle className="w-5 h-5" />,
    href: "#",
    color: "hover:bg-green-600",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post("/api/send-email", formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      alert("Failed to send email");
    }
    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen relative bg-slate-50 dark:bg-[#0a0a0c] text-slate-900 dark:text-slate-100 selection:bg-indigo-100 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-500 dark:from-white dark:to-slate-500">
            Get in Touch
          </h1>
          <p className="max-w-xl mx-auto text-lg text-slate-500 dark:text-slate-400 font-medium">
            Have a question or ready to start? We&apos;re here to help you excel
            in your language journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Form Side - Glass Card */}
          <div className="lg:col-span-7 h-full">
            <div className="h-full relative p-8 md:p-12 bg-white/40 dark:bg-white/[0.03] backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-[2.5rem] shadow-2xl transition-all duration-500 hover:shadow-indigo-500/5">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-indigo-600 rounded-full" />
                Send us a Message
              </h2>

              {submitted ? (
                <div className="flex flex-col items-center justify-center h-64 text-center animate-in zoom-in-95 duration-500">
                  <div className="p-4 bg-green-500/10 rounded-full mb-4">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-slate-500 mt-2">
                    We will reach out to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-indigo-600 font-bold flex items-center gap-2"
                  >
                    Send another <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="w-full bg-slate-200/20 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      className="w-full bg-slate-200/20 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full bg-slate-200/20 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                  <select
                    required
                    className="w-full bg-slate-200/20 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none transition-all"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                  >
                    <option value="" className="dark:bg-slate-900">
                      Select Subject
                    </option>
                    <option value="enrollment" className="dark:bg-slate-900">
                      Course Enrollment
                    </option>
                    <option value="inquiry" className="dark:bg-slate-900">
                      General Inquiry
                    </option>
                  </select>
                  <textarea
                    required
                    rows={4}
                    placeholder="Your Message..."
                    className="w-full bg-slate-200/20 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                  <button
                    disabled={isSubmitting}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Side - Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Professional Map Wrapper */}
            <div className="relative group overflow-hidden rounded-[2.5rem] border border-white/20 dark:border-white/10 shadow-xl h-[350px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=..."
                className="absolute inset-0 w-full h-full
             transition-all duration-700
             grayscale-0 dark:invert dark:opacity-80
             group-hover:invert-0 group-hover:opacity-100"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* Info Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((info, i) => (
                <div
                  key={i}
                  className="p-6 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl hover:border-indigo-500/50 transition-all group"
                >
                  <div className="text-indigo-600 dark:text-indigo-400 mb-4 transform group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <h4 className="font-bold text-sm mb-1">{info.title}</h4>
                  <div className="space-y-0.5">
                    {info.details.map((d, idx) => (
                      <p
                        key={idx}
                        className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight truncate"
                      >
                        {d}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials Card */}
            <div className="p-8 bg-indigo-600 rounded-[2.5rem] text-white flex flex-col items-center sm:items-start">
              <h3 className="text-xl font-bold mb-4">Follow Our Journey</h3>
              <div className="flex gap-4">
                {socialLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className={`p-3 bg-white/10 rounded-2xl transition-all ${link.color} hover:shadow-lg`}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
