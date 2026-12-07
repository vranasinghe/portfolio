"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/portfolio";
import SectionHeader from "@/components/SectionHeader";

const categories = skills;

export default function Toolkit() {
  const [activeCategory, setActiveCategory] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="band-dark">
    <section className="wrap py-14 md:py-[72px] bg-transparent">
      <SectionHeader
        compact
        title="Tech Stack"
      />

      {/* Category tabs: one swipeable line on phones instead of five wrapped rows */}
      <motion.div
        className="scroll-strip gap-2 mb-5 md:mb-6"
        role="group"
        aria-label="Skill categories"
        initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ delay: 0.2 }}
      >
        {categories.map((cat, i) => (
          <button
            key={cat.category}
            onClick={(e) => {
              setActiveCategory(i);
              // Bring a half-hidden tab fully into the swipe row
              e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
            }}
            aria-pressed={activeCategory === i}
            className={`relative flex min-h-11 md:min-h-0 items-center gap-1.5 whitespace-nowrap px-4 py-2 text-sm font-medium border overflow-hidden transition-colors duration-200 ${activeCategory === i
                ? "text-white border-[#1f56f0]"
                : "bg-[var(--card-bg)] text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)]"
              }`}
          >
            {activeCategory === i && (
              <motion.span
                layoutId="toolkit-tab-pill"
                className="absolute inset-0 bg-[#1f56f0]"
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{cat.category}</span>
          </button>
        ))}
      </motion.div>

      {categories[activeCategory].description && (
        <p className="mb-5 text-sm text-[var(--text-muted)]">
          {categories[activeCategory].description}
        </p>
      )}

      {/* Mount the selected grid immediately, even during rapid category changes. */}
        <motion.div
          key={activeCategory}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 min-[480px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2.5 sm:gap-4"
        >
          {categories[activeCategory].items.map((skill, i) => {
            // Skills sit on the black band: use the light variant of dark brand colours when defined
            const activeColor = skill.darkBrandColor ?? skill.brandColor;

            return (
              <motion.div
                key={skill.name}
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04, duration: 0.25 }}
                whileHover={{
                  y: -3,
                  borderColor: activeColor,
                  boxShadow: `0 6px 20px ${skill.hoverGlow}`
                }}
                style={{
                  backgroundColor: skill.bgColor,
                  borderColor: `${activeColor}4D` // 4D = 30% opacity in hex
                }}
                className={`group relative min-w-0 min-h-[112px] overflow-hidden flex flex-col items-center justify-center gap-2 p-3 sm:p-4 border transition-all duration-200 ${skill.href ? "col-span-2 lg:col-span-3" : "cursor-default"}`}
              >
                {skill.href && (
                  <a
                    href={skill.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-20 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent-color)]"
                  >
                    <span className="sr-only">View {skill.name} in the café project on GitHub (opens in a new tab)</span>
                  </a>
                )}
                {/* Light band that sweeps across on hover */}
                <span aria-hidden="true" className="tile-sweep" />
                {skill.Icon ? (
                  <skill.Icon
                    className="relative h-[46px] w-9 shrink-0 transition-all duration-300 opacity-80 group-hover:opacity-100 group-hover:scale-110"
                    style={{ color: activeColor }}
                  />
                ) : skill.iconUrl ? (
                  <img
                    src={skill.iconUrl} loading="lazy" width={skill.squareIcon ? 46 : skill.vivid ? 78 : 36} height={skill.squareIcon || skill.vivid ? 46 : 36}
                    alt={skill.name}
                    className={`relative transition-all duration-300 group-hover:scale-110 object-contain ${
                      skill.squareIcon ? "w-[46px] h-[46px] opacity-100" : skill.vivid ? "w-[78px] h-[46px] opacity-100" : "w-[36px] h-[36px]"
                    } ${
                      // Dark logos need a white plate to stay readable without recolouring them
                      skill.lightPlate ? "bg-white rounded-md p-0.5" : skill.vivid ? "" : "opacity-80 group-hover:opacity-100"
                    }`}
                  />
                ) : null}
                <span
                  className="relative max-w-full break-words text-[13px] sm:text-xs text-center font-medium text-[var(--text-secondary)] leading-snug transition-colors duration-300"
                  onMouseEnter={e => (e.currentTarget.style.color = activeColor)}
                  onMouseLeave={e => (e.currentTarget.style.color = '')}
                >
                  {skill.name}
                </span>
                {skill.href && (
                  <span aria-hidden="true" className="relative text-xs text-[var(--text-secondary)] underline underline-offset-4">
                    View café project ↗
                  </span>
                )}
              </motion.div>
            );
          })}
        </motion.div>
    </section>
    </div>
  );
}
