'use client'

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeIn, staggerContainer } from "../../utils/motion";
import { FaGithub, FaYoutube } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { IoLogoVercel } from "react-icons/io5";
const tardinimage = '/images/tardin.webp'
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { AI_PAGE_PATHS } from "../../contexts/LanguageContext";

const GUIDE_SLUG = "combien-coute-une-ia-sur-mesure";
import { useTranslation } from "../../hooks/useTranslation";
import { scrollToSection } from "../../utils/scrollToSection";

export default function UnderHeader() {
  const { t, language, homeHref } = useTranslation();
  return (
    <div className="bg-bg-primary mt-4 mb-8">
      {/* Section container */}
      <motion.div
        variants={staggerContainer(0.1, 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="relative bg-bg-primary z-[1]"
        style={{ padding: 'clamp(8px, 1vw, 16px) clamp(20px, 4vw, 50px)' }}
      >
        {/* upElement */}
        <div
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1.5fr)] items-start gap-6 lg:gap-8 max-lg:justify-items-center max-lg:text-center"
          style={{ fontSize: 'clamp(1.1rem, 1.4vw + 0.8rem, 1.9rem)' }}
        >
          <div className="relative z-[2] flex flex-col max-lg:items-center">
            <p className="m-0 p-2 lg:-ml-2 font-semibold text-black leading-[1.2]">
              {t.hero.intro}
              <br />
              <span className="font-bold">{t.hero.role}</span>
            </p>
            <p className="m-0 mt-3 max-w-[36ch] text-base leading-relaxed text-black/70">
              {t.hero.remote}
            </p>
            {/* Boutons secondaires */}
            <div className="mt-5 flex flex-wrap gap-2.5 max-lg:justify-center">
              <a
                href={homeHref('app-showcase')}
                onClick={(e) => {
                  if (scrollToSection('app-showcase')) e.preventDefault()
                }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#1b1530] px-4 py-2 text-sm font-semibold text-[#1b1530] no-underline transition-colors duration-300 hover:bg-[#1b1530] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                {t.hero.btnWork}
              </a>
              <Link
                href="/formations"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#1b1530] px-4 py-2 text-sm font-semibold text-[#1b1530] no-underline transition-colors duration-300 hover:bg-[#1b1530] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                {t.hero.btnTraining}
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-sm font-semibold max-lg:justify-center">
              <a
                href="https://vercel.com/tardindevs-projects"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Voir mes projets sur Vercel"
                className="inline-flex items-center gap-2 text-[#1b1530] no-underline hover:text-[#4b0082] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                <IoLogoVercel aria-hidden className="h-5 w-5" />
                Vercel
              </a>
              <a
                href="https://github.com/TardinDev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Voir mon profil GitHub"
                className="inline-flex items-center gap-2 text-[#1b1530] no-underline hover:text-[#4b0082] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                <FaGithub aria-hidden className="h-5 w-5" />
                GitHub
              </a>
              <a
                href="https://www.youtube.com/@tardindavy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ma chaîne YouTube"
                className="inline-flex items-center gap-2 text-[#1b1530] no-underline hover:text-[#4b0082] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                <FaYoutube aria-hidden className="h-5 w-5 text-[#e00]" />
                YouTube
              </a>
              <a
                href="mailto:tardindavy@gmail.com"
                aria-label="Me contacter par email"
                className="inline-flex items-center gap-2 text-[#1b1530] no-underline hover:text-[#4b0082] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                <IoIosMail aria-hidden className="h-6 w-6 text-[#4b0082]" />
                Email
              </a>
            </div>
            <p className="m-0 mt-5 flex items-center gap-3 max-lg:justify-center">
              <span className="text-[44px] font-extrabold leading-none tracking-[-0.03em] text-[#4b0082]">7</span>
              <span className="text-base font-semibold leading-tight text-[#1b1530]">{t.hero.experienceLong}</span>
            </p>

          </div>
          {/* Person image */}
          <motion.div
            variants={fadeIn("up", "tween", 0.2, 1)}
            className="relative z-[1] group justify-self-center"
          >
            <Image
              src={tardinimage}
              alt="Tardin"
              width={280}
              height={280}
              priority
              sizes="(max-width: 640px) 150px, (max-width: 1024px) 220px, 260px"
              className="h-auto object-contain border-[3px] border-purple-800 rounded-full opacity-90 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:scale-105"
              style={{ width: 'clamp(150px, 20vw, 260px)', height: 'auto' }}
            />
          </motion.div>
          <div
            className="relative z-[2] flex flex-col items-end max-lg:items-center gap-5"
          >
            <h1 className="m-0 px-4 py-2 max-sm:px-0 text-[length:inherit] text-right max-lg:text-center text-black font-semibold leading-[1.25] max-sm:text-[1.05rem] [text-wrap:balance] max-w-[30ch]">
              <span>{t.hero.smartSolutions1}</span>
              {' '}
              <span>{t.hero.smartSolutions2}</span>
              {' '}
              <span>{t.hero.smartSolutions3}</span>
            </h1>
            <div className="flex flex-wrap items-center gap-3 px-4 max-sm:px-0 text-base max-lg:justify-center">
              <a
                href="#contact"
                onClick={(e) => {
                  if (scrollToSection('contact')) e.preventDefault()
                }}
                className="inline-flex items-center rounded-full bg-[#4b0082] px-6 py-3 font-semibold text-white no-underline shadow-[0_6px_18px_rgba(75,0,130,0.28)] transition-colors duration-300 hover:bg-[#1b1530] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                {t.hero.ctaPrimary}
              </a>
              <Link
                href={AI_PAGE_PATHS[language]}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#4b0082] bg-white px-6 py-[10px] font-semibold text-[#4b0082] no-underline transition-colors duration-300 hover:bg-[#4b0082] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                {t.hero.ctaAi}
                <HiArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            {/* Widgets */}
            <div className="mt-2 grid w-full max-w-[460px] grid-cols-1 gap-3 sm:grid-cols-2 px-4 max-sm:px-0 text-left">
              <Link
                href={`/blog/${GUIDE_SLUG}`}
                className="group flex flex-col rounded-2xl bg-white p-4 no-underline shadow-[0_6px_24px_rgba(27,21,48,0.08)] ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(27,21,48,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                <span className="text-xs font-semibold text-[#4b0082]">{t.hero.widgetGuideLabel}</span>
                <span className="mt-2 text-[15px] font-bold leading-snug text-[#1b1530]">{t.hero.widgetGuideTitle}</span>
                <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4b0082]">
                  {t.hero.widgetGuideCta}
                  <HiArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
              <Link
                href="/formations/machine-learning"
                className="group flex flex-col rounded-2xl bg-[#1b1530] p-4 no-underline shadow-[0_6px_24px_rgba(27,21,48,0.18)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(27,21,48,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
              >
                <span className="text-xs font-semibold text-[#c9b6ff]">{t.hero.widgetTrainingLabel}</span>
                <span className="mt-2 text-[15px] font-bold leading-snug text-white">{t.hero.widgetTrainingTitle}</span>
                <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 group-hover:text-white">
                  {t.hero.widgetTrainingCta}
                  <HiArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
