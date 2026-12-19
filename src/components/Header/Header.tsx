'use client'

import { IoIosMail } from "react-icons/io";
import { BiMenuAltRight } from "react-icons/bi";
import { FaEnvelope } from "react-icons/fa";
import { motion } from 'framer-motion';
import { headerVariants } from "../../utils/motion";
import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import EvoubapLogo from "./EvoubapLogo";
import { useActiveSectionContext } from "../../contexts/ActiveSectionContext";
import { useTranslation } from "../../hooks/useTranslation";

const MotionLink = motion(Link);

const subHeaderContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const subHeaderItem = {
  hidden: { opacity: 0, y: -12, scale: 0.85 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 420, damping: 22 },
  },
};

const Menu = ({ menuOpened }: { menuOpened: boolean }) => {
  const { t, homeHref } = useTranslation();

  return (
    <ul
      className={`uppercase text-[15px] m-0 p-0 list-none gap-6 cursor-pointer flex justify-around items-center md:static md:flex-row md:w-auto md:max-h-none md:overflow-visible md:bg-transparent md:p-0 md:rounded-none md:items-center md:justify-around max-md:absolute max-md:list-none max-md:gap-6 max-md:font-medium max-md:flex-col ${menuOpened ? "max-md:right-0" : "max-md:-right-full"} max-md:top-full max-md:mt-2 max-md:w-[85vw] max-md:max-w-[15rem] max-md:max-h-[80vh] max-md:overflow-auto max-md:bg-white max-md:p-6 max-md:flex max-md:rounded-2xl max-md:transition-all max-md:duration-300 max-md:items-start max-md:justify-end max-md:shadow-md`}
    >
      <li className="list-none hover:text-accent-blue">
        <Link href={homeHref()} className="no-underline text-black visited:text-black active:text-black hover:text-black focus:text-black">
          {t.header.home}
        </Link>
      </li>
      <li className="list-none hover:text-accent-blue">
        <a href={homeHref('app-showcase')} className="no-underline text-black visited:text-black active:text-black hover:text-black focus:text-black">
          {t.header.projects}
        </a>
      </li>
      <li className="list-none hover:text-accent-blue">
        <a href={homeHref('howItWorks')} className="no-underline text-black visited:text-black active:text-black hover:text-black focus:text-black">
          {t.header.method}
        </a>
      </li>
      <li className="list-none hover:text-accent-blue">
        <Link href="/formations" className="no-underline text-black visited:text-black active:text-black hover:text-black focus:text-black">
          {t.header.training}
        </Link>
      </li>
      <li className="normal-case flex gap-[0.1rem] flex-wrap items-center font-bold hover:text-secondary list-none max-md:text-sm">
        <p className="m-0">tardindavy@gmail.com</p>
        <IoIosMail size={"30px"} className="ml-1 text-secondary p-[4px] bg-white rounded-full shadow-[0px_2px_4px_rgba(0,0,0,0.25)]" />
      </li>
    </ul>
  );
};

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);
  const { activeColor } = useActiveSectionContext();
  const { language, toggleLanguage, t, homeHref } = useTranslation();
  const pathname = usePathname();

  // En haut de page le header est une pilule flottante ; dès qu'on défile il devient une barre pleine largeur.
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const [spacerHeight, setSpacerHeight] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Le header est fixe : on réserve sa place (hauteur + marge du haut de la pilule) pour que le contenu ne saute pas.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const update = () => setSpacerHeight(bar.offsetHeight + (window.innerWidth >= 640 ? 20 : 8));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(bar);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpened(prev => !prev);
  }, []);

  const smoothScrollTo = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    history.replaceState(null, '', `#${id}`);
  }, []);

  return (
    <>
      <div aria-hidden="true" style={{ height: spacerHeight }} />
      <div
        className={`fixed inset-x-0 top-0 z-[99] ${scrolled ? 'px-0 pt-0' : 'px-2 sm:px-6 pt-2 sm:pt-5'}`}
        style={{ transition: 'padding 400ms ease' }}
      >
      <div
        ref={barRef}
        className={`mx-auto py-0 px-3 sm:px-6 md:px-8 ${scrolled ? 'rounded-none' : 'rounded-[28px] sm:rounded-[60px]'}`}
        style={{
          maxWidth: scrolled ? '100%' : '1280px',
          backgroundColor: scrolled ? activeColor : '#ffffff',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
          transition: 'max-width 400ms ease, border-radius 400ms ease, background-color 500ms ease',
        }}
      >
        <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 sm:gap-x-6 gap-y-1.5 py-2 sm:py-2.5">
        <motion.div
          initial="hidden"
          animate="show"
          variants={headerVariants}
          className="md:row-span-2 flex items-center"
        >
          <a href={homeHref()} aria-label="Evoubap — accueil" className="inline-flex items-center no-underline">
            <EvoubapLogo className="h-12 sm:h-14 lg:h-[70px] w-auto" />
          </a>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={headerVariants}
          className="justify-self-end flex items-center font-medium"
        >
          <Menu menuOpened={menuOpened} />

          {/* for menu in small screen */}
          <div className="hidden max-md:block cursor-pointer" onClick={toggleMenu}>
            <BiMenuAltRight size={26} color="purple" />
          </div>
        </motion.div>

        {/* Sub-header bar: FullStack links + Language toggle */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={subHeaderContainer}
          className="col-span-2 md:col-span-1 relative z-10 flex justify-end items-center flex-wrap gap-1.5 sm:gap-2 md:gap-2.5"
        >
          <MotionLink
            variants={subHeaderItem}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="/machine-learning"
            aria-label={t.header.mlChipLong}
            aria-current={pathname === '/machine-learning' ? 'page' : undefined}
            className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border-2 border-[#4b0082] text-white bg-[#4b0082] hover:bg-[#0a0a0a] hover:border-[#0a0a0a] no-underline shadow-sm sm:shadow-md hover:shadow-lg whitespace-nowrap transition-colors"
          >
            <span className="sm:hidden">{t.header.mlChipShort}</span>
            <span className="hidden sm:inline">{t.header.mlChipLong}</span>
          </MotionLink>
          <motion.a
            variants={subHeaderItem}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href={homeHref('fullstack-node')}
            className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border-2 border-[#61dafb] text-[#0a0a0f] bg-[#61dafb]/90 backdrop-blur-sm hover:bg-[#61dafb] no-underline shadow-sm sm:shadow-md hover:shadow-lg whitespace-nowrap"
          >
            <span className="sm:hidden">Node</span>
            <span className="hidden sm:inline">React/NodeJs</span>
          </motion.a>
          <motion.a
            variants={subHeaderItem}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href={homeHref('fullstack-spring')}
            className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border-2 border-[#6db33f] text-white bg-[#6db33f]/90 backdrop-blur-sm hover:bg-[#6db33f] no-underline shadow-sm sm:shadow-md hover:shadow-lg whitespace-nowrap"
          >
            <span className="sm:hidden">Spring</span>
            <span className="hidden sm:inline">React/Spring-Boot</span>
          </motion.a>
          <motion.a
            variants={subHeaderItem}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href={homeHref('payments')}
            onClick={(e) => smoothScrollTo(e, 'payments')}
            aria-label={t.header.paymentsChipLong}
            className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border-2 border-[#0a0a0a] text-white bg-[#0a0a0a] hover:bg-[#4b0082] hover:border-[#4b0082] no-underline shadow-sm sm:shadow-md hover:shadow-lg whitespace-nowrap transition-colors"
          >
            <span className="sm:hidden">{t.header.paymentsChipShort}</span>
            <span className="hidden sm:inline">{t.header.paymentsChipLong}</span>
          </motion.a>
          <motion.a
            variants={subHeaderItem}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:tardindavy@gmail.com"
            className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border-2 border-[#4b0082] text-white bg-[#4b0082] hover:bg-[#3a0066] no-underline shadow-sm sm:shadow-md hover:shadow-lg whitespace-nowrap"
            aria-label="Contact par email"
          >
            <FaEnvelope className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Email</span>
          </motion.a>
          <motion.button
            variants={subHeaderItem}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLanguage}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-sm font-bold border-2 border-purple-800 text-purple-800 bg-white/90 backdrop-blur-sm hover:bg-purple-800 hover:text-white transition-colors duration-300 cursor-pointer shadow-sm sm:shadow-md hover:shadow-lg whitespace-nowrap"
            aria-label={language === 'fr' ? 'Switch to English' : 'Passer en Français'}
          >
            <span className={language === 'fr' ? 'opacity-100' : 'opacity-40'}>FR</span>
            <span className="text-purple-400">|</span>
            <span className={language === 'en' ? 'opacity-100' : 'opacity-40'}>EN</span>
          </motion.button>
        </motion.div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Header;
