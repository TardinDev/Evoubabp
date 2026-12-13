'use client'

import { FaReact } from "react-icons/fa";
import {
  SiPython,
  SiPytorch,
  SiOpencv,
  SiFastapi,
  SiRaspberrypi,
  SiExpo,
  SiNextdotjs,
  SiPostgresql,
  SiDocker,
  SiGooglecolab
} from "react-icons/si";
import { HiArrowRight } from "react-icons/hi";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../../utils/motion";
import Link from "next/link";
import { useTranslation } from "../../hooks/useTranslation";
import { PROJET_POULES_PATHS } from "../../data/projetPoules";
import type { IconType } from "react-icons";

interface TechItem {
  Icon: IconType;
  name: string;
  color: string;
}

const TECHS: TechItem[] = [
  { Icon: SiPython, name: "Python", color: "#FFD43B" },
  { Icon: SiPytorch, name: "PyTorch", color: "#EE4C2C" },
  { Icon: SiOpencv, name: "OpenCV", color: "#5C9EFF" },
  { Icon: SiGooglecolab, name: "Colab", color: "#F9AB00" },
  { Icon: SiRaspberrypi, name: "Raspberry Pi", color: "#E8336D" },
  { Icon: SiFastapi, name: "FastAPI", color: "#05998B" },
  { Icon: FaReact, name: "React Native", color: "#61DAFB" },
  { Icon: SiExpo, name: "Expo", color: "#FFFFFF" },
  { Icon: SiNextdotjs, name: "Next.js", color: "#FFFFFF" },
  { Icon: SiPostgresql, name: "PostgreSQL", color: "#60A5FA" },
];

const PROGRESS = 90;

export default function CurrentProject() {
  const { t, language } = useTranslation();

  const handleViewMore = () => {
    const target = document.getElementById('app-showcase');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#4b0082]">

      <motion.div
        variants={staggerContainer(0.1, 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="relative z-[1] w-full px-3 sm:px-4 py-4"
      >
        <div className="grid md:grid-cols-2 gap-3 md:gap-4">
          {/* LEFT — Project details */}
          <motion.div
            variants={fadeIn("right", "tween", 0.2, 0.8)}
            className="rounded-xl p-4 sm:p-5 flex flex-col gap-3 backdrop-blur-sm"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            }}
          >
            {/* Status badge */}
            <div className="flex items-center gap-2 self-start px-3 py-1 rounded-full border border-emerald-400/30 bg-emerald-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-semibold text-emerald-300">
                {t.currentProject.statusInProgress}
              </span>
            </div>

            <h2 className="text-white font-bold text-lg sm:text-xl leading-tight">
              {t.currentProject.title}
            </h2>

            <p className="text-white/80 text-[0.85rem] sm:text-[0.9rem] leading-relaxed">
              {t.currentProject.description}
            </p>

            <Link
              href={PROJET_POULES_PATHS[language]}
              className="group inline-flex items-center gap-2 self-start px-4 py-2 rounded-full font-semibold text-xs sm:text-sm text-[#4b0082] bg-white hover:bg-white/90 transition-colors duration-300"
            >
              <span>{t.currentProject.learnMore}</span>
              <HiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {/* Progress bar */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs sm:text-xs font-medium text-white/60">
                  {t.currentProject.progressLabel}
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  {t.currentProject.progress}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full overflow-hidden bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${PROGRESS}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                  className="h-full rounded-full bg-emerald-400"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Tech stack + CTA */}
          <motion.div
            variants={fadeIn("left", "tween", 0.3, 0.8)}
            className="rounded-xl p-4 sm:p-5 flex flex-col gap-3 backdrop-blur-sm"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            }}
          >
            <h2 className="text-white font-bold text-lg sm:text-xl">
              {t.currentProject.techUsed}
            </h2>

            <motion.div
              variants={fadeIn("up", "tween", 0.4, 0.8)}
              className="grid grid-cols-5 gap-1.5 sm:gap-2"
            >
              {TECHS.map(({ Icon, name, color }) => (
                <div
                  key={name}
                  title={name}
                  className="group flex flex-col items-center justify-center gap-1 py-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 cursor-pointer"
                >
                  <Icon
                    className="w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300 group-hover:scale-110"
                    style={{ color }}
                  />
                  <span
                    className="text-[8px] sm:text-[9px] font-medium text-white/60 group-hover:text-white transition-colors duration-300 text-center px-1 leading-tight"
                  >
                    {name}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.button
              variants={fadeIn("up", "tween", 0.5, 0.8)}
              onClick={handleViewMore}
              className="group inline-flex items-center justify-center gap-2 self-start px-4 py-2 rounded-full font-semibold text-xs sm:text-sm text-white bg-[#7C3AED] hover:bg-[#6d28d9] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(124,58,237,0.4)] hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t.currentProject.viewMore}</span>
              <HiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
