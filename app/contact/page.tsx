"use client";
import React, { useState } from "react";
import axios from "axios";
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
} from "lucide-react";

const contactInfo = [
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Location",
    details: ["Kathmandu, Nepal", "Online Classes Worldwide"],
    color: "text-blue-500",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email",
    details: ["info@passtheexcellence.com", "support@passtheexcellence.com"],
    color: "text-purple-500",
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Phone",
    details: ["+977 9800000000", "+977 9811111111"],
    color: "text-green-500",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Hours",
    details: ["Sun - Fri: 6AM - 9PM", "Saturday: 8AM - 6PM"],
    color: "text-orange-500",
  },
];

const socialLinks = [
  { name: "Facebook", icon: <Facebook className="w-5 h-5" />, href: "#" },
  { name: "Instagram", icon: <Instagram className="w-5 h-5" />, href: "#" },
  { name: "YouTube", icon: <Youtube className="w-5 h-5" />, href: "#" },
  { name: "WhatsApp", icon: <MessageCircle className="w-5 h-5" />, href: "#" },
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
    setIsSubmitting(true); // Bug fix: Start loading before request
    try {
      await axios.post("/api/send-email", formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to send email. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] pt-24 pb-16 transition-colors duration-300">
      {/* Background Decorative Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#5227FF]/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#8A5CFF]/10 blur-[120px]" />
      </div>

      <section className="relative mx-auto max-w-6xl px-4 py-12 text-center">
        <span className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-[#5227FF] bg-[#5227FF]/10 rounded-full border border-[#5227FF]/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5227FF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5227FF]"></span>
          </span>
          Get In Touch
        </span>
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-gray-900 dark:text-white">
          Let&apos;s <span className="text-[#5227FF]">Connect.</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium">
          Ready to master German? Our team is standing by to help you choose the
          right path for your goals.
        </p>
      </section>

      {/* Contact Info Cards */}
      <section className="mx-auto max-w-6xl px-4 mb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((info, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-[2rem] bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-white dark:border-zinc-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[#5227FF]/10 hover:border-[#5227FF]/40 transition-all duration-500"
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-slate-100 dark:bg-zinc-800 transition-colors group-hover:bg-[#5227FF] group-hover:text-white ${info.color}`}
              >
                {info.icon}
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
                {info.title}
              </h3>
              {info.details.map((detail, i) => (
                <p
                  key={i}
                  className="text-zinc-500 dark:text-zinc-400 text-sm font-medium leading-relaxed"
                >
                  {detail}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Form - Glassmorphism Card */}
          <div className="lg:col-span-3">
            <div className="p-8 md:p-10 rounded-[2.5rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl relative overflow-hidden">
              <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
                Send a Message <Send className="w-6 h-6 text-[#5227FF]" />
              </h2>

              {submitted ? (
                <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Thank You!
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 mb-8">
                    Your inquiry has been received. Our team will reach out
                    soon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 bg-zinc-900 dark:bg-white text-white dark:text-black font-bold rounded-2xl hover:scale-105 transition-transform"
                  >
                    New Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 ml-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 ml-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 ml-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] outline-none transition-all"
                        placeholder="+977"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 ml-1">
                        Subject
                      </label>
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] outline-none transition-all appearance-none"
                      >
                        <option value="">Select Purpose</option>
                        <option value="enrollment">Course Enrollment</option>
                        <option value="inquiry">General Inquiry</option>
                        <option value="support">Support</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 ml-1">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-5 py-4 rounded-2xl border-2 border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] outline-none transition-all resize-none"
                      placeholder="How can we help?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 bg-[#5227FF] text-white font-black rounded-2xl shadow-[0_10px_30px_rgba(82,39,255,0.3)] hover:shadow-[0_10px_40px_rgba(82,39,255,0.5)] hover:-translate-y-1 transition-all disabled:opacity-70 flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      "Blast Off"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Visual Map Card */}
            <div className="group relative h-64 rounded-[2.5rem] overflow-hidden border-2 border-white dark:border-zinc-800 shadow-xl">
              <div className="absolute inset-0 bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
              <iframe
                className="relative w-full h-full grayscale dark:invert-[0.9] opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113032.29278216315!2d85.256093!3d27.7089603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu!5e0!3m2!1sen!2snp!4v1625650000000!5m2!1sen!2snp"
                loading="lazy"
              ></iframe>
            </div>

            {/* Social Connect */}
            <div className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-xl">
              <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
                Social Orbit
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-transparent hover:border-[#5227FF]/30 hover:bg-white dark:hover:bg-zinc-800 transition-all group"
                  >
                    <span className="text-zinc-400 group-hover:text-[#5227FF] transition-colors">
                      {social.icon}
                    </span>
                    <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Action */}
            <div className="p-8 rounded-[2.5rem] bg-zinc-900 dark:bg-[#5227FF] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />
              <h3 className="text-2xl font-black mb-2">Need Help?</h3>
              <p className="text-zinc-400 dark:text-white/80 mb-6 text-sm font-medium">
                Get an instant response on WhatsApp.
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="flex-1 py-4 bg-white text-black rounded-2xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-tighter hover:bg-[#5227FF] hover:text-white dark:hover:bg-zinc-900 transition-all"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
