"use client";
import React, { useState } from "react";
import axios from "axios";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  FaFacebook,

  FaYoutube,

  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";
import Map from "@/components/ui/PTEMap";

const contactInfo = [
  {
    icon: <MapPin className="w-6 h-6" />,
    href: "https://maps.app.goo.gl/jxvvygGg1LHnOTEaY",
    title: "Location",
    details: ["New Baneshwor, Kathmandu", "Online Classes Worldwide"],
    color: "text-blue-500",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    href: "mailto:passtheexcellence75@gmail.com",
    title: "Email",
    details: ["passtheexcellence75@gmail.com", "info@passtheexcellence.com"],
    color: "text-purple-500",
  },
  {
    icon: <Phone className="w-6 h-6" />,
    href: "tel:+9779808699330",
    title: "Phone",
    details: ["+977 9808699330"],
    color: "text-green-500",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    href: "https://maps.app.goo.gl/jxvvygGg1LHnOTEaY",
    title: "Hours",
    details: ["Available Online 24/7", "Office: Mon-Fri 9am-6pm"],
    color: "text-orange-500",
  },
];
const socialLinks = [
  { name: "Facebook", icon: <FaFacebook className="w-5 h-5" />, href: "https://www.facebook.com/passtheexcellencenepal" },
  { name: "Linkedin", icon: <FaLinkedin className="w-5 h-5" />, href: "https://www.linkedin.com/company/pass-the-excellence/" },
  { name: "YouTube", icon: <FaYoutube className="w-5 h-5" />, href: "https://www.youtube.com/@LearnGermanInNepali-2024" },
  { name: "WhatsApp", icon: <FaWhatsapp className="w-5 h-5" />, href: "https://wa.me/+9779808699330" },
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
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] pt-24 pb-16 transition-colors duration-300">
      <section className="relative mx-auto max-w-6xl px-4 py-12 text-center">
        <span className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-[#5227FF] bg-[#5227FF]/10 rounded-full border border-[#5227FF]/20">
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5227FF]"></span>
          </span>
          Get In Touch
        </span>
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-gray-900 dark:text-white">
          Let&apos;s <span className="text-[#5227FF]">Connect.</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium">
          Ready to learn German? Or willing to collaborate? You are just one
          click away.
        </p>
      </section>

      {/* Contact Info Cards */}
<section className="mx-auto max-w-6xl px-4 mb-16">
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {contactInfo.map((info, idx) => {
      const isExternal = info.href.startsWith("http");
      return (
        <a
          key={idx}
          href={info.href}
          {...(isExternal && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
          className="group p-8 rounded-lg bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border-4 dark:border-zinc-800 shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:border-[#5227FF]/20 transition-colors transition-transform duration-300 hover:cursor-pointer"
        >
          <div className="flex flex-row items-center justify-between">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-slate-100 dark:bg-zinc-800 transition-colors ${info.color}`}
            >
              {info.icon}
            </div>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors group-hover:text-[#5227FF] group-hover:-translate-y-4 group-hover:translate-x-2 transition-transform duration-300">
              <GoArrowUpRight className="w-5 h-5" />
            </div>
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
        </a>
      );
    })}
  </div>
</section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="w-full grid sm:grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form - Glassmorphism Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="p-4 md:p-6 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl relative overflow-hidden">
              <h2 className="text-xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
                Send a Message <Send className="w-4 h-4 text-[#5227FF]" />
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
                  <div className="grid grid-cols-1 gap-5">
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 ml-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-3 py-3 rounded-lg border-2 border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-lg"
                        placeholder="Ram Bahadur"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 ml-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-3 py-3 rounded-lg border-2 border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-lg"
                        placeholder="ram@gmail.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 ml-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-3 py-3 rounded-lg border-2 border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-lg"
                        placeholder="+977"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 ml-1">
                        Subject
                      </label>
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full px-3 py-3 rounded-lg border-2 border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-lg"
                      >
                        <option value="">Select Purpose</option>
                        <option value="Course Enrollment">
                          Course Enrollment
                        </option>
                        <option value="Collaboration">Collaboration</option>
                        <option value="Feedback">Feedback</option>
                        <option value="To join the team">Join our team</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 ml-1">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-3 py-3 rounded-lg border-2 border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#5227FF] focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-lg"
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
                      "Send Message "
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="flex flex-col gap-6">
            {/* Visual Map Card */}
            <div className="group relative h-98 rounded-lg overflow-hidden border-2 border-white dark:border-zinc-800 shadow-xl">
              <div className="absolute inset-0 bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
              <Map />
            </div>

            {/* Social Connect */}
            <div className="p-8 rounded-lg bg-white dark:bg-zinc-900 border-3 border-zinc-300 dark:border-zinc-800 shadow-4xl">
              <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
                Social Orbit
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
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
          </div>
        </div>
      </section>
    </main>
  );
}
