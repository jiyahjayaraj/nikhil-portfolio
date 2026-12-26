"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Play, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    // Replace with your Web3Forms access key (Get one for free at web3forms.com)
    const accessKey: string = "7b570b77-33d7-4313-af69-6f3ea5be064b";

    if (accessKey === "YOUR_ACCESS_KEY_HERE" || !accessKey) {
      // Simulate form submission if no key is provided yet
      setTimeout(() => {
        setFormState("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 1500);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: "Portfolio Contact Form"
        })
      });

      const data = await response.json();
      if (data.success) {
        setFormState("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        alert(data.message || "Failed to send message. Please try again.");
        setFormState("idle");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      alert("Something went wrong. Please try again later.");
      setFormState("idle");
    }
  };

  return (
    <section id="contact" className="relative pt-8 pb-12 sm:pb-16 lg:pt-10 lg:pb-24 px-4 sm:px-6 lg:px-16 border-b border-border-color bg-bg overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-highlight/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[250px] h-[250px] bg-highlight/2 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-[1150px] mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="text-[9px] font-sans font-bold tracking-[0.25em] text-highlight uppercase flex items-center gap-2">
              <span className="w-3.5 h-[1px] bg-highlight inline-block"></span>
              Contact
            </span>
          </div>
          <h2 className="font-serif font-normal text-3xl md:text-[2.5rem] text-text-primary tracking-tight mb-3">
            Let&apos;s Work Together
          </h2>
          <p className="text-xs md:text-sm font-sans font-light text-text-secondary max-w-sm">
            Got a project? Drop me a message.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">

          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4.5 w-full text-left">

            {/* Email Card */}
            <div className="flex items-center gap-4.5 p-4.5 bg-surface/40 backdrop-blur-md border border-border-color/60 rounded-2xl hover:border-highlight/30 hover:shadow-[0_8px_30px_rgb(246,48,73,0.02)] -translate-y-0 hover:-translate-y-0.5 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-highlight/5 border border-highlight/15 text-highlight flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Mail className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] uppercase tracking-[0.2em] font-sans font-semibold text-text-secondary/40">
                  Email
                </span>
                <a href="mailto:nikhilvt33@gmail.com" className="text-[0.875rem] text-text-primary hover:text-highlight transition-colors font-sans mt-0.5">
                  nikhilvt33@gmail.com
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="flex items-center gap-4.5 p-4.5 bg-surface/40 backdrop-blur-md border border-border-color/60 rounded-2xl hover:border-highlight/30 hover:shadow-[0_8px_30px_rgb(246,48,73,0.02)] -translate-y-0 hover:-translate-y-0.5 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-highlight/5 border border-highlight/15 text-highlight flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Phone className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] uppercase tracking-[0.2em] font-sans font-semibold text-text-secondary/40">
                  Phone
                </span>
                <a href="tel:+919207635560" className="text-[0.875rem] text-text-primary hover:text-highlight transition-colors font-sans mt-0.5">
                  +91 9207635560
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-4.5 p-4.5 bg-surface/40 backdrop-blur-md border border-border-color/60 rounded-2xl hover:border-highlight/30 hover:shadow-[0_8px_30px_rgb(246,48,73,0.02)] -translate-y-0 hover:-translate-y-0.5 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-highlight/5 border border-highlight/15 text-highlight flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] uppercase tracking-[0.2em] font-sans font-semibold text-text-secondary/40">
                  Location
                </span>
                <span className="text-[0.875rem] text-text-primary font-sans mt-0.5">
                  India
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 w-full bg-surface/20 backdrop-blur-md border border-border-color/60 p-6 lg:p-7 rounded-2xl text-left relative overflow-hidden">
            <AnimatePresence mode="wait">
              {formState !== "success" ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4.5 w-full"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Name and Email Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5">
                    {/* Name */}
                    <div className="flex flex-col">
                      <label htmlFor="contact-name" className="text-[8.5px] uppercase tracking-[0.25em] font-sans font-semibold text-text-secondary/50 mb-1.5">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#0a0a0c]/80 border border-border-color/60 hover:border-text-secondary/20 focus:border-highlight/60 focus:ring-1 focus:ring-highlight/10 text-[0.875rem] text-text-primary px-3.5 py-2.5 rounded-xl placeholder:text-text-secondary/45 outline-none transition-all duration-300"
                        autoComplete="name"
                      />
                    </div>
                    {/* Email */}
                    <div className="flex flex-col">
                      <label htmlFor="contact-email" className="text-[8.5px] uppercase tracking-[0.25em] font-sans font-semibold text-text-secondary/50 mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#0a0a0c]/80 border border-border-color/60 hover:border-text-secondary/20 focus:border-highlight/60 focus:ring-1 focus:ring-highlight/10 text-[0.875rem] text-text-primary px-3.5 py-2.5 rounded-xl placeholder:text-text-secondary/45 outline-none transition-all duration-300"
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col">
                    <label htmlFor="contact-subject" className="text-[8.5px] uppercase tracking-[0.25em] font-sans font-semibold text-text-secondary/50 mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      placeholder="Project inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#0a0a0c]/80 border border-border-color/60 hover:border-text-secondary/20 focus:border-highlight/60 focus:ring-1 focus:ring-highlight/10 text-[0.875rem] text-text-primary px-3.5 py-2.5 rounded-xl placeholder:text-text-secondary/45 outline-none transition-all duration-300"
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col">
                    <label htmlFor="contact-message" className="text-[8.5px] uppercase tracking-[0.25em] font-sans font-semibold text-text-secondary/50 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#0a0a0c]/80 border border-border-color/60 hover:border-text-secondary/20 focus:border-highlight/60 focus:ring-1 focus:ring-highlight/10 text-[0.875rem] text-text-primary px-3.5 py-2.5 rounded-xl placeholder:text-text-secondary/45 outline-none transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="mt-2.5">
                    <button
                      type="submit"
                      disabled={formState === "submitting"}
                      className="btn primary w-full md:w-auto px-7 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-black/20 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                    >
                      {formState === "submitting" ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>Let&apos;s talk</span>
                          <Play className="w-3 h-3 fill-none stroke-[2] transition-transform text-current rotate-0" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  className="flex flex-col items-center text-center py-10 gap-4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                >
                  <CheckCircle className="w-12 h-12 text-highlight animate-pulse" />
                  <div>
                    <h3 className="font-serif font-light text-xl text-text-primary mb-2.5">
                      Message Sent!
                    </h3>
                    <p className="text-text-secondary font-sans font-light text-xs max-w-sm leading-relaxed">
                      Thank you for reaching out. Nikhil will review your request and get back to you within 24 hours.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
