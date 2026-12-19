'use client'

import dynamic from "next/dynamic";
import Header from "../components/Header/Header";
import AiProjectsSection from "../components/AiProjects/AiProjectsSection";
import LazyMount from "../components/LazyMount";
import Footer from "../components/TheFooter/Footer";
import { ActiveSectionProvider } from "../contexts/ActiveSectionContext";
import { ChatBotProvider } from "../contexts/ChatBotContext";
import { AI_PAGE_PATHS, LanguageProvider, type Language } from "../contexts/LanguageContext";
import useActiveSection from "../hooks/useActiveSection";

const ContactSection = dynamic(() => import("../components/Contact/ContactSection"), { ssr: false });

const SECTIONS = [
  { id: 'ia-projets', color: '#EEEBF3' },
  { id: 'contact', color: '#F3E5F5' },
  { id: 'footer', color: '#ECEFF1' },
];

const LABELS: Record<Language, { ai: string; contact: string }> = {
  fr: { ai: 'IA sur mesure', contact: 'Contact' },
  en: { ai: 'Custom AI', contact: 'Contact' },
};

// Page « IA sur mesure » : les dix projets d'IA, puis le formulaire de contact
// vers lequel renvoient « Parler d'un projet comme celui-ci » et « Décrire mon projet ».
export default function AiProjectsPage({ lang = 'fr' }: { lang?: Language }) {
  const { activeSection, activeColor } = useActiveSection(SECTIONS);
  const label = LABELS[lang];

  return (
    <LanguageProvider urlLanguage={lang} pagePaths={AI_PAGE_PATHS}>
    <ChatBotProvider>
      <ActiveSectionProvider value={{ activeSection, activeColor }}>
        <Header />
        <main id="main-content">
          <section id="ia-projets" aria-label={label.ai}>
            <AiProjectsSection />
          </section>
          <LazyMount as="section" id="contact" ariaLabel={label.contact} minHeight={500}>
            <ContactSection />
          </LazyMount>
        </main>
        <div id="footer">
          <Footer />
        </div>
      </ActiveSectionProvider>
    </ChatBotProvider>
    </LanguageProvider>
  );
}
