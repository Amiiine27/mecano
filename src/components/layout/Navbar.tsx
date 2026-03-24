"use client";

import { useEffect, useState } from "react";
import { Wrench, CircleDollarSign, Star, CalendarCheck } from "lucide-react";

const links = [
  { label: "Compétences", href: "#skills", icon: Wrench },
  { label: "Tarifs", href: "#tarifs", icon: CircleDollarSign },
  { label: "Avis", href: "#avis", icon: Star },
  { label: "RDV", href: "#rdv", icon: CalendarCheck },
];

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY; // position scroll actuelle
      setVisible(current === 0 || current <= lastScroll); // condition : scroll vers le haut OU tout en haut)
      setLastScroll(current); // mise à jour)
    };

    window.addEventListener("scroll", handleScroll); // brancher l'écouteur
    return () => window.removeEventListener("scroll", handleScroll); // cleanup
  }, [lastScroll /* dépendance */]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 hidden md:flex items-center justify-between px-8 h-16 transition-transform 
        duration-300 bg-[#f5f5f0]/80 backdrop-blur-md  ${visible ? "translate-y-0" : "-translate-y-full"}`}
      >
        <span className="font-black uppercase tracking-tight text-lg">
          Mécano
        </span>

        <nav className="absolute left-1/2 -translate-x-1/2 flex gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide hover:text-yellow-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="bg-yellow-400 text-black text-sm font-bold px-5 py-2 uppercase tracking-wide hover:bg-yellow-300 transition-colors"
          href="#rdv"
        >
          Prendre RDV
        </a>
      </header>

      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex" >
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.href}
              href={link.href}
              className='flex flex-1 flex-col items-center py-3 gap-1 justify-center text-black hover:text-yellow-400 transition-colors'
            >
              <Icon size={20} />
              <span className="text-[10px] font-semibold uppercase tracking-wide">{link.label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
