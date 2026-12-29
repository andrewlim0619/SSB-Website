"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_LOCATIONS } from "@/data/contactLocations";

import { contactCopy, englishLocationLabels, type ContactLanguage, type ContactError } from "@/data/contactCopy";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm({ language = "id" }: { language?: ContactLanguage }) {
  const copy = contactCopy[language];
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", location: "", otherLocation: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorCode, setErrorCode] = useState<ContactError>("send");

  useEffect(() => {
    formRef.current?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((field) => field.setCustomValidity(""));
  }, [language]);

  const handleInvalid = (event: React.FormEvent<HTMLFormElement>) => {
    const field = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    field.setCustomValidity("");
    if (field.validity.valid) return;
    const code: ContactError = field.name === "location" ? "location"
      : field.name === "otherLocation" ? "otherLocation"
      : field.validity.typeMismatch ? "email"
      : field.validity.tooLong ? "maxLength" : "required";
    field.setCustomValidity(copy.errors[code]);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "location" && value !== "Lainnya" ? { otherLocation: "" } : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.location === "Lainnya" && !form.otherLocation.trim()) {
      setStatus("error");
      setErrorCode("otherLocation");
      return;
    }
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        const code = Object.prototype.hasOwnProperty.call(copy.errors, data.code) ? data.code as ContactError : "send";
        setErrorCode(code);
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm({ name: "", email: "", phone: "", location: "", otherLocation: "", message: "" });
    } catch {
      setStatus("error");
      setErrorCode("send");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-6">
        <div className="w-16 h-16 rounded-full bg-teal/10 border border-teal/20 flex items-center justify-center mb-5">
          <svg className="w-8 h-8 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-navy mb-2">{copy.success}</h3>
        <p className="text-gray-500 text-sm mb-6 max-w-xs">
          {copy.successDescription}
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn-outline text-sm"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} onInvalid={handleInvalid} onInput={(event) => {
      const field = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      field.setCustomValidity("");
    }} className="space-y-5">
      {/* Name + Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold text-navy uppercase tracking-wide mb-1.5">
            {copy.name} <span className="text-teal">*</span>
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={100}
            placeholder={copy.namePlaceholder}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/30 transition"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold text-navy uppercase tracking-wide mb-1.5">
            {copy.email} <span className="text-teal">*</span>
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            maxLength={200}
            placeholder={copy.emailPlaceholder}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/30 transition"
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="contact-phone" className="block text-xs font-bold text-navy uppercase tracking-wide mb-1.5">
            {copy.phone}
        </label>
        <input
          type="tel"
          id="contact-phone"
            name="phone"
          value={form.phone}
          onChange={handleChange}
          maxLength={30}
          placeholder="+62 812 3456 7890"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/30 transition"
        />
      </div>

      {/* Location */}
      <div>
        <label htmlFor="contact-location" className="block text-xs font-bold text-navy uppercase tracking-wide mb-1.5">
          {copy.location} <span className="text-teal">*</span>
        </label>
        <div className="relative">
          <select
            id="contact-location"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
            className={`w-full min-w-0 appearance-none border border-gray-200 bg-white rounded-xl pl-4 pr-12 py-3 text-sm font-normal ${form.location ? "text-gray-700" : "text-gray-300"} focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/30 transition`}
          >
            <option value="" disabled>{copy.locationPlaceholder}</option>
            {CONTACT_LOCATIONS.map((location) => (
              <option key={location} value={location} className="text-gray-700">{location === "Lainnya" ? copy.other : language === "en" ? englishLocationLabels[location] ?? location : location}</option>
            ))}
          </select>
          <svg aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      {form.location === "Lainnya" && (
        <div>
          <label htmlFor="contact-other-location" className="block text-xs font-bold text-navy uppercase tracking-wide mb-1.5">
            {copy.otherLocation} <span className="text-teal">*</span>
          </label>
          <input
            id="contact-other-location"
            type="text"
            name="otherLocation"
            value={form.otherLocation}
            onChange={handleChange}
            required
            maxLength={100}
            pattern={".*\\S.*"}
            title={copy.errors.otherLocation}
            placeholder={copy.otherPlaceholder}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/30 transition"
          />
        </div>
      )}

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold text-navy uppercase tracking-wide mb-1.5">
            {copy.message} <span className="text-teal">*</span>
        </label>
        <textarea
          id="contact-message"
            name="message"
          value={form.message}
          onChange={handleChange}
          required
          maxLength={5000}
          rows={5}
          placeholder={copy.messagePlaceholder}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/30 transition resize-none"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-red-500 text-xs font-medium">{copy.errors[errorCode]}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? (
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            {copy.sending}
          </span>
        ) : (
          <span className="flex items-center gap-2">
            {copy.send}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </span>
        )}
      </button>

      <p className="text-xs text-gray-400 text-center">
        {copy.privacy}
      </p>
    </form>
  );
}
