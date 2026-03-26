"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useRef } from "react";
import * as Icons from "lucide-react";

// Le type d'un skill tel que Drizzle le retourne
type Skill = {
  id: number;
  category: string;
  label: string;
  description: string;
  icon: string;
  order: number;
};

type Props = {
  maintenance: Skill[];
  reparation: Skill[];
};

export default function SkillsClient({ maintenance, reparation }: Props) {
  const [openCategory, setOpenCategory] = useState({
    maintenance: false,
    reparation: false,
  });
  const [activeCategory, setActiveCategory] = useState<
    "maintenance" | "reparation" | null
  >(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleCategory = (category: "maintenance" | "reparation") => {
    setOpenCategory((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const touchStart = useRef(0);
  const touchEnd = useRef(0);

  const currentSkills =
    activeCategory === "maintenance" ? maintenance : reparation;
  const skill = currentSkills[activeIndex];

  return (
    <div>
      {/* DESKTOP */}
      <div className="hidden md:flex gap-6 px-8 py-16 items-start">
        {/* Panneau Maintenance */}
        <div className="flex-1">
          <button
            onClick={() => toggleCategory("maintenance")}
            className="w-full py-4 font-black uppercase tracking-widest text-lg border-2 border-black hover:bg-black hover:text-white transition-colors"
          >
            Maintenance
          </button>

          <AnimatePresence>
            {openCategory.maintenance && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Part 2c : grid cards ici */}
                <div className="grid grid-cols-3 gap-4 mt-4 justify-items-start">
                  {maintenance.map((skill) => {
                    const Icon = Icons[
                      skill.icon as keyof typeof Icons
                    ] as React.ElementType;
                    return (
                      <div
                        key={skill.id}
                        className="flex flex-col items-center gap-2 p-4 bg-gray-100 rounded-2xl max-w-[160px] w-full"
                      >
                        <Icon size={40} className="text-yellow-400" />
                        <p className="font-bold uppercase text-sm text-center">
                          {skill.label}
                        </p>
                        <p className="text-sm text-gray-500 text-center">
                          {skill.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Panneau Réparation — même structure */}
        <div className="flex-1">
          <button
            onClick={() => toggleCategory("reparation")}
            className="w-full py-4 font-black uppercase tracking-widest text-lg border-2 border-black hover:bg-black hover:text-white transition-colors"
          >
            Reparation
          </button>

          <AnimatePresence>
            {openCategory.reparation && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Part 2c : grid cards ici */}
                <div className="grid grid-cols-3 gap-4 mt-4 justify-items-start">
                  {reparation.map((skill) => {
                    const Icon = Icons[
                      skill.icon as keyof typeof Icons
                    ] as React.ElementType;
                    return (
                      <div
                        key={skill.id}
                        className="flex flex-col items-center gap-2 p-4 bg-gray-100 rounded-2xl max-w-[160px] w-full"
                      >
                        <Icon size={40} className="text-yellow-400" />
                        <p className="font-bold uppercase text-sm text-center">
                          {skill.label}
                        </p>
                        <p className="text-sm text-gray-500 text-center">
                          {skill.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/**MOBILE */}
      <div className="md:hidden px-4 py-8">
        {/* Deux boutons collés */}
        <div className="flex">
          <button
            onClick={() =>
              setActiveCategory(
                activeCategory === "maintenance" ? null : "maintenance",
              )
            }
            className={`flex-1 py-3 font-bold uppercase border-2 border-black transition-colors
                      ${
                        activeCategory === "maintenance"
                          ? "bg-black text-white"
                          : "bg-white text-black"
                      }`}
          >
            Maintenance
          </button>
          <button
            onClick={() =>
              setActiveCategory(
                activeCategory === "reparation" ? null : "reparation",
              )
            }
            className={`flex-1 py-3 font-bold uppercase border-2 border-black transition-colors
                      ${
                        activeCategory === "reparation"
                          ? "bg-black text-white"
                          : "bg-white text-black"
                      }`}
          >
            Réparation
          </button>
        </div>

        {/* Part 2e : carré skills ici */}
        {/* Card mobile */}
        {activeCategory && (
          <div
            onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              touchEnd.current = e.changedTouches[0].clientX;
              const diff = touchEnd.current - touchStart.current;
              const skills =
                activeCategory === "maintenance" ? maintenance : reparation;
              if (diff < -50) {
                setActiveIndex((prev) => Math.min(prev + 1, skills.length - 1));
              }
              if (diff > 50) {
                setActiveIndex((prev) => Math.max(prev - 1, 0));
              }
            }}
            className="mt-4 bg-gray-100 rounded-2xl p-8 flex flex-col items-center gap-4"
          >
            {skill &&
              (() => {
                const Icon = Icons[
                  skill.icon as keyof typeof Icons
                ] as React.ElementType;
                return (
                  <>
                    <Icon size={40} className="text-yellow-400" />
                    <p className="font-bold uppercase text-sm text-center">
                      {skill.label}
                    </p>
                    <p className="text-sm text-gray-500 text-center">
                      {skill.description}
                    </p>
                  </>
                );
              })()}
          </div>
        )}
      </div>
    </div>
  );
}
