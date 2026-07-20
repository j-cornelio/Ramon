/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { BookOpen, Sparkles, AlertCircle } from "lucide-react";

interface AboutViewProps {
  onBack: () => void;
  lang: "EN" | "ES";
}

const NLS = {
  EN: {
    title: "ABOUT US",
    sub: "Discover the heritage, mysticism, and secrets behind Mamajuana.",
    back: "Back to Home",
    historyTitle: "The Legend of Mamajuana",
    traditionLabel: "Herbal Heritage",
    secretBlend: "Taino Origins",
    bannedRegime: "Mysteriously Banned",
    factTitle: "Historical Trivia",
    aphrodisiacNote: "Traditional folklore names Mamajuana as a potent natural aphrodisiac, elevating its legendary reputation across the Caribbean."
  },
  ES: {
    title: "NOSOTROS",
    sub: "Descubre la herencia, el misticismo y los secretos detrás de la Mamajuana.",
    back: "Volver al Inicio",
    historyTitle: "La Leyenda de la Mamajuana",
    traditionLabel: "Herencia Herbal",
    secretBlend: "Orígenes Taínos",
    bannedRegime: "Prohibición Misteriosa",
    factTitle: "Trivia Histórica",
    aphrodisiacNote: "El folclore tradicional señala la Mamajuana como un potente afrodisíaco natural, elevando su legendaria reputación en todo el Caribe."
  }
};

export default function AboutView({ onBack, lang }: AboutViewProps) {
  const nls = NLS[lang] || NLS.EN;

  const englishHistoryText =
    "Its roots can be traced back to the Taínos, the Caribbean’s indigenous people, who used the same mix of herbs to create a medicinal tea before European explorers added alcohol to the elixir. It was later banned under Rafael Trujillo’s oppressive regime in the mid-1900s when the dictator discovered it was being used as an aphrodisiac. This only added to mamajuana’s mysticism and popularity.";

  const spanishHistoryText =
    "Sus raíces se remontan a los taínos, el pueblo indígena del Caribe, quienes utilizaban la misma mezcla de hierbas para elaborar un té medicinal antes de que los exploradores europeos añadieran alcohol al elixir. Más tarde fue prohibida bajo el régimen opresivo de Rafael Trujillo a mediados del siglo XX, cuando el dictador descubrió que se utilizaba como afrodisíaco. Esto solo se sumó a la popularidad y el misticismo de la mamajuana.";

  const historyText = lang === "ES" ? spanishHistoryText : englishHistoryText;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 z-20 relative text-[#1d2c33]"
    >
      {/* Page Title & Go Back Banner */}
      <div className="border-b-2 border-[#1d2c33] pb-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-chunky text-2xl sm:text-4xl font-black uppercase tracking-tight flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-[#fb3a2f]" />
            {nls.title}
          </h1>
          <p className="text-sm font-medium opacity-75 mt-1">{nls.sub}</p>
        </div>
        <button
          onClick={onBack}
          className="font-chunky text-xs font-bold uppercase tracking-widest text-[#1d2c33] hover:opacity-60 transition border-[3px] border-[#1d2c33] px-5 py-2.5 rounded-full bg-white shadow-[2px_2px_0px_0px_rgba(29,44,51,1)] cursor-pointer"
        >
          ← {nls.back}
        </button>
      </div>

      {/* Main Container Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Side: Magnificent Hero Image & Sub-graphics */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="w-full border-4 border-[#1d2c33] rounded-[2.5rem] overflow-hidden bg-white shadow-[8px_8px_0px_0px_rgba(29,44,51,1)] aspect-[4/3] relative flex items-center justify-center"
          >
            <img
              src="https://res.cloudinary.com/dkicj8zmk/image/upload/v1781882409/mamjuana_ingredients_gpgbve.png"
              alt="Mamajuana Traditional Raw Ingredients"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none pointer-events-none"
            />
            {/* Visual Label overlay */}
            <div className="absolute top-4 left-4 bg-[#ffd11a] text-[#1d2c33] font-chunky text-[11px] sm:text-xs font-black uppercase px-3 py-1.5 rounded-xl border-2 border-[#1d2c33] shadow-[2px_2px_0px_0px_rgba(29,44,51,1)] tracking-wider">
              🍃 Ocuri & Canelilla
            </div>
          </motion.div>
        </div>

        {/* Right Side: Historical Text Content Story */}
        <div className="lg:col-span-6 flex flex-col justify-between bg-[#fffef7] border-4 border-[#1d2c33] rounded-[2.5rem] p-6 sm:p-10 shadow-[8px_8px_0px_0px_rgba(29,44,51,1)]">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#f59e0b] animate-pulse" />
              <span className="font-mono text-xs uppercase font-bold tracking-widest text-amber-600">
                {lang === "ES" ? "NUESTROS ORÍGENES" : "OUR INDIGENOUS HERITAGE"}
              </span>
            </div>

            <h2 className="font-chunky text-2xl sm:text-3xl font-black uppercase text-[#1d2c33] leading-tight-none border-b-2 border-[#1d2c33]/10 pb-3">
              {nls.historyTitle}
            </h2>

            {/* Core Story Paragraph with customized quote style */}
            <p className="font-sans text-[17px] sm:text-[18px] leading-relaxed font-semibold text-slate-800 tracking-tight whitespace-pre-line">
              {historyText}
            </p>
          </div>

          {/* Highlights Mini Cards */}
          <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t-2 border-[#1d2c33]/10">
            <div className="bg-[#52ebd1]/15 border-2 border-[#1d2c33] rounded-2xl p-4 flex flex-col justify-between">
              <span className="font-chunky text-xs uppercase font-bold text-[#1d2c33]">
                {nls.secretBlend}
              </span>
              <p className="font-mono text-[10px] text-[#1d2c33]/80 mt-1 uppercase leading-snug">
                {lang === "ES" ? "Bebida herbal autóctona" : "Native herbal brew origins"}
              </p>
            </div>
            <div className="bg-[#fb3a2f]/10 border-2 border-[#1d2c33] rounded-2xl p-4 flex flex-col justify-between">
              <span className="font-chunky text-xs uppercase font-bold text-[#fb3a2f]">
                {nls.bannedRegime}
              </span>
              <p className="font-mono text-[10px] text-[#1d2c33]/80 mt-1 uppercase leading-snug">
                {lang === "ES" ? "Régimen de 1950" : "1950 oppressive ban cycle"}
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start mt-6 bg-slate-100 p-4 rounded-2xl border-2 border-[#1d2c33] text-xs font-mono font-medium leading-normal text-slate-700">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#fb3a2f] mt-0.5" />
            <div>
              <strong className="text-black uppercase">{nls.factTitle}:</strong> {nls.aphrodisiacNote}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
