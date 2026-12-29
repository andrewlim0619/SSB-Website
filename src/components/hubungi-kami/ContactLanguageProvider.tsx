"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { ContactLanguage } from "@/data/contactCopy";

const ContactLanguageContext = createContext<{
  language: ContactLanguage;
  setLanguage: (language: ContactLanguage) => void;
} | null>(null);

export function ContactLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<ContactLanguage>("id");

  return (
    <ContactLanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </ContactLanguageContext.Provider>
  );
}

export function useContactLanguage() {
  const context = useContext(ContactLanguageContext);
  if (!context) throw new Error("ContactLanguageProvider is required.");
  return context;
}
