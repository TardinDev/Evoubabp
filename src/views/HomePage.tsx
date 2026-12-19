'use client'

import dynamic from "next/dynamic";
import Header from "../components/Header/Header";
import UnderHeader from "../components/Header/UnderHeader";
import CurrentProject from "../components/Header/CurrentProject";
import JarvisPromo from "../components/JarvisPromo/JarvisPromo";
import PoulesSpotlight from "../components/ProjectSpotlight/PoulesSpotlight";
import Projects from "../components/projects/Projects";
import LazyMount from "../components/LazyMount";
import HomeFAQ from "../components/FAQ/HomeFAQ";
import Footer from "../components/TheFooter/Footer";
import { ActiveSectionProvider } from "../contexts/ActiveSectionContext";
import { ChatBotProvider } from "../contexts/ChatBotContext";
import { LanguageProvider, type Language } from "../contexts/LanguageContext";
import useActiveSection from "../hooks/useActiveSection";

const HowItWorks = dynamic(() => import("../components/projects/HowItWorks12"), { ssr: false });
const AppShowcaseSection = dynamic(() => import("../components/ShowCaseprojects/AppShowcaseSection"), { ssr: false });
const FullStackNodeSection = dynamic(() => import("../components/FullStack/FullStackNodeSection"), { ssr: false });
const FullStackSpringSection = dynamic(() => import("../components/FullStack/FullStackSpringSection"), { ssr: false });
const FullStackFlyTaxiSection = dynamic(() => import("../components/FullStack/FullStackFlyTaxiSection"), { ssr: false });
const DevToolsSectionTest = dynamic(() => import("../components/DevTools/DevToolsSectionTest"), { ssr: false });
const AISection = dynamic(() => import("../components/AI/AISection"), { ssr: false });
const DockerSection = dynamic(() => import("../components/Docker/DockerSection"), { ssr: false });
const FrontendSection = dynamic(() => import("../components/Frontend/FrontendSection"), { ssr: false });
const BackendSection = dynamic(() => import("../components/Backend/BackendSection"), { ssr: false });
const TechUsed = dynamic(() => import("../components/TechUsed/TechUsed"), { ssr: false });
const ToolsSection = dynamic(() => import("../components/Tools/ToolsSection"), { ssr: false });
const ChatBot = dynamic(() => import("../components/ChatBot/ChatBot"), { ssr: false });
const TestimonialsSection = dynamic(() => import("../components/Testimonials/TestimonialsSection"), { ssr: false });
const ContactSection = dynamic(() => import("../components/Contact/ContactSection"), { ssr: false });
const PaymentsSection = dynamic(() => import("../components/Payments/PaymentsSection"), { ssr: false });

const SECTION_LABELS: Record<Language, Record<string, string>> = {
  fr: {
    intro: 'Présentation', current: 'Projet en cours', showcase: "Vitrine d'applications",
    tech: 'Technologies utilisées', testimonials: 'Témoignages', node: 'Projet Node.js',
    spring: 'Projet Spring Boot', flytaxi: 'Projet Fly & Taxi', devtools: 'Outils de développement',
    tools: 'Outils', payments: 'Moyens de paiement intégrés', contact: 'Contact',
  },
  en: {
    intro: 'Introduction', current: 'Current project', showcase: 'App showcase',
    tech: 'Tech stack', testimonials: 'Testimonials', node: 'Node.js project',
    spring: 'Spring Boot project', flytaxi: 'Fly & Taxi project', devtools: 'Development tools',
    tools: 'Tools', payments: 'Payment integrations', contact: 'Contact',
  },
};

export default function HomePage({ lang = 'fr' }: { lang?: Language }) {
  const label = SECTION_LABELS[lang];
  const sections = [
    { id: 'header-section', color: '#F8F7F1' },
    { id: 'under-header', color: '#FFF5E1' },
    { id: 'current-project', color: '#E8F4F8' },
    { id: 'projects', color: '#F0E6FF' },
    { id: 'howItWorks', color: '#E8F5E9' },
    { id: 'app-showcase', color: '#FFF3E0' },
    { id: 'tech-used', color: '#F5F5F7' },
    { id: 'testimonials', color: '#F8FAFC' },
    { id: 'fullstack-node', color: '#E8F5E9' },
    { id: 'fullstack-spring', color: '#F3E5F5' },
    { id: 'fullstack-flytaxi', color: '#FFE8DF' },
    { id: 'dev-tools', color: '#E3F2FD' },
    { id: 'tools-section', color: '#FCE4EC' },
    { id: 'frontend-tech', color: '#E1F5FE' },
    { id: 'backend-tech', color: '#E8F5E9' },
    { id: 'ai-innovation', color: '#EDE7F6' },
    { id: 'docker-devops', color: '#E3F2FD' },
    { id: 'payments', color: '#F0EFFF' },
    { id: 'faq', color: '#F8F7F1' },
    { id: 'contact', color: '#F3E5F5' },
    { id: 'footer', color: '#ECEFF1' },
  ];

  const { activeSection, activeColor } = useActiveSection(sections);

  return (
    <LanguageProvider urlLanguage={lang}>
    <ChatBotProvider>
      <ActiveSectionProvider value={{ activeSection, activeColor }}>
        <Header />
        <main id="main-content">
          <section id="header-section" aria-label={label.intro}>
            <UnderHeader />
          </section>
          <section id="current-project" aria-label={label.current}>
            <CurrentProject />
          </section>
          <Projects id="projects" />
          <LazyMount minHeight={400}><ChatBot /></LazyMount>
          <LazyMount minHeight={600}><HowItWorks id="howItWorks" /></LazyMount>
          <LazyMount as="section" id="app-showcase" ariaLabel={label.showcase} minHeight={600}>
            <AppShowcaseSection />
          </LazyMount>
          <LazyMount as="section" id="tech-used" ariaLabel={label.tech} minHeight={500}>
            <TechUsed />
          </LazyMount>
          <LazyMount as="section" id="testimonials" ariaLabel={label.testimonials} minHeight={500}>
            <TestimonialsSection />
          </LazyMount>
          <LazyMount as="section" id="fullstack-node" ariaLabel={label.node} minHeight={700}>
            <FullStackNodeSection />
          </LazyMount>
          <LazyMount as="section" id="fullstack-spring" ariaLabel={label.spring} minHeight={700}>
            <FullStackSpringSection />
          </LazyMount>
          <LazyMount as="section" id="fullstack-flytaxi" ariaLabel={label.flytaxi} minHeight={700}>
            <FullStackFlyTaxiSection />
          </LazyMount>
          <LazyMount as="section" id="dev-tools" ariaLabel={label.devtools} minHeight={500}>
            <DevToolsSectionTest />
          </LazyMount>
          <LazyMount as="section" id="tools-section" ariaLabel={label.tools} minHeight={500}>
            <ToolsSection />
          </LazyMount>
          <LazyMount minHeight={500}><FrontendSection id="frontend-tech" /></LazyMount>
          <LazyMount minHeight={500}><BackendSection id="backend-tech" /></LazyMount>
          <LazyMount minHeight={500}><AISection id="ai-innovation" /></LazyMount>
          <LazyMount minHeight={500}><DockerSection id="docker-devops" /></LazyMount>
          <LazyMount as="section" id="payments" ariaLabel={label.payments} minHeight={700}>
            <PaymentsSection />
          </LazyMount>
          <HomeFAQ />
          <LazyMount as="section" id="contact" ariaLabel={label.contact} minHeight={500}>
            <ContactSection />
          </LazyMount>
        </main>
        <JarvisPromo />
        <PoulesSpotlight />
        <div id="footer">
          <Footer />
        </div>
      </ActiveSectionProvider>
    </ChatBotProvider>
    </LanguageProvider>
  )
}
