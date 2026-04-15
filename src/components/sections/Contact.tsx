"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/lib/data";
import Section from "@/components/Section";
import emailjs from "@emailjs/browser";

// EmailJS configuration - Replace with your actual keys from emailjs.com
const EMAILJS_SERVICE_ID = "service_gmv3bxn";
const EMAILJS_TEMPLATE_ID = "template_3nddual";
const EMAILJS_PUBLIC_KEY = "EfxTYLXZLURuGP7RU";
const EMAILJS_CONFIGURED = EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<"success" | "error" | null>(
    null,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setSendStatus(null);

    if (!EMAILJS_CONFIGURED) {
      // Fallback: open email client if EmailJS not configured
      const name = (formRef.current?.from_name as HTMLInputElement)?.value;
      const email = (formRef.current?.from_email as HTMLInputElement)?.value;
      const subject = (formRef.current?.subject as HTMLInputElement)?.value;
      const message = (formRef.current?.message as HTMLTextAreaElement)?.value;

      const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        subject || "Portfolio Contact",
      )}&body=${encodeURIComponent(
        `From: ${name}\nEmail: ${email}\n\n${message}`,
      )}`;
      window.location.href = mailtoLink;
      setIsSending(false);
      formRef.current?.reset();
      return;
    }

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY,
      );
      setSendStatus("success");
      formRef.current?.reset();
      setTimeout(() => setSendStatus(null), 5000);
    } catch (error) {
      console.error("Email send error:", error);
      setSendStatus("error");
      setTimeout(() => setSendStatus(null), 5000);
    } finally {
      setIsSending(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: "#",
    },
  ];

  return (
    <Section
      id="contact"
      title="Get In Touch"
      subtitle="Have a project in mind or want to discuss opportunities? Let's connect!"
      className="bg-[#0a0a0a]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          {contactInfo.map((info, index) => (
            <motion.a
              key={info.label}
              href={info.href}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 bg-[#111] border border-[#222] rounded-xl hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#10b981] to-[#3b82f6] rounded-lg flex items-center justify-center flex-shrink-0">
                <info.icon width={20} height={20} className="text-white" />
              </div>
              <div>
                <p className="text-[#a1a1aa] text-xs">{info.label}</p>
                <p className="text-[#ededed] font-medium text-sm group-hover:text-accent transition-colors">
                  {info.value}
                </p>
              </div>
            </motion.a>
          ))}

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-4"
          >
            <h4 className="text-[#ededed] font-semibold mb-4">Follow Me</h4>
            <div className="flex items-center gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-[#111] border border-[#222] rounded-lg flex items-center justify-center text-[#a1a1aa] hover:border-accent hover:text-accent transition-all duration-200"
                aria-label="GitHub"
              >
                <GithubIcon width={20} height={20} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-[#111] border border-[#222] rounded-lg flex items-center justify-center text-[#a1a1aa] hover:border-accent hover:text-accent transition-all duration-200"
                aria-label="LinkedIn"
              >
                <LinkedinIcon width={20} height={20} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2"
        >
          {/* Success/Error Messages */}
          {sendStatus === "success" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-[#10b981]/10 border border-[#10b981]/30 rounded-lg flex items-center gap-3"
            >
              <CheckCircle className="text-[#10b981]" width={20} height={20} />
              <span className="text-[#10b981] font-medium">
                Message sent successfully! I'll get back to you soon.
              </span>
            </motion.div>
          )}

          {sendStatus === "error" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3"
            >
              <AlertCircle className="text-red-500" width={20} height={20} />
              <span className="text-red-500 font-medium">
                Something went wrong. Please try again or email me directly.
              </span>
            </motion.div>
          )}

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[#a1a1aa] text-sm mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="from_name"
                  required
                  className="w-full px-4 py-3 bg-[#111] border border-[#222] rounded-lg text-[#ededed] focus:outline-none focus:border-accent transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-[#a1a1aa] text-sm mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="from_email"
                  required
                  className="w-full px-4 py-3 bg-[#111] border border-[#222] rounded-lg text-[#ededed] focus:outline-none focus:border-accent transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-[#a1a1aa] text-sm mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-4 py-3 bg-[#111] border border-[#222] rounded-lg text-[#ededed] focus:outline-none focus:border-accent transition-colors"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-[#a1a1aa] text-sm mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="w-full px-4 py-3 bg-[#111] border border-[#222] rounded-lg text-[#ededed] focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Tell me about your project or opportunity..."
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#10b981] to-[#3b82f6] text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-accent/25 disabled:opacity-50 disabled:cursor-not-allowed"
              title={
                !EMAILJS_CONFIGURED
                  ? "Opens your email client"
                  : "Send directly"
              }
            >
              {isSending ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send width={18} height={18} />
                  {EMAILJS_CONFIGURED ? "Send Message" : "Send via Email"}
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
