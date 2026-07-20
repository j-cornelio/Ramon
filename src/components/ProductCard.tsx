/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Flavor } from "../types";
import MamajuanaBottleImg from "../assets/images/mamajuana_bottle_1780243462097.png";

interface ProductCardProps {
  key?: string | number;
  flavor: Flavor;
  onViewDetails: (flavor: Flavor) => void;
  lang?: string;
  isFirst?: boolean;
}

export default function ProductCard({ flavor, onViewDetails, lang = "EN", isFirst }: ProductCardProps) {
  // Map specific flavors to matching visual box background colors to look EXACTLY like the image
  const getCardBg = (id: string, themeBg: string) => {
    switch (id) {
      case "mocha":
        return "#a1fcb1"; // Soft delicious minty green card
      case "coco":
        return "#54e5fe"; // Coastal blue card
      case "hazelnut":
        return "#fcd153"; // Toasted filbert gold card
      case "matcha":
        return "#7eed9d"; // Smooth green card
      case "citrus":
        return "#ffe17d"; // Yuzu energy yellow-gold card
      case "classic":
        return "#ecbc8d"; // Classic mocha warm card
      case "mapa":
      case "litro-cuadrado":
        return "#fca586"; // Premium warm coral/terracotta card
      case "stix":
        return "#eadeca"; // Beautiful vintage parchment background
      default:
        return themeBg;
    }
  };

  const cardBg = getCardBg(flavor.id, flavor.theme.primary);

  return (
    <motion.div
      onClick={() => onViewDetails(flavor)}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      className="group cursor-pointer select-none pb-4"
    >
      {/* Cartoon Card Box Panel */}
      <div
        className="relative aspect-[3/4] rounded-[2rem] border-2 border-[#1d2c33] flex flex-col items-center justify-center overflow-hidden transition-all duration-300 shadow-[0_4px_24px_rgba(29,44,51,0.08)] group-hover:shadow-[0_8px_32px_rgba(29,44,51,0.12)] h-[340px] sm:h-[400px] w-full"
        style={{ backgroundColor: cardBg }}
      >
        {/* Subtle decorative can shadow outline */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[80%] h-[75%] bg-[#1d2c33]/5 rounded-[3rem] filter blur-xl pointer-events-none" />

        {/* Beautiful Mamajuana Bottle Image with blended background */}
        <div className="relative z-10 w-full h-[85%] flex items-center justify-center p-6 select-none pointer-events-none">
          <img
            src={flavor.image || MamajuanaBottleImg}
            alt={flavor.name}
            className={`h-full object-contain drop-shadow-xl transition-transform duration-300 group-hover:scale-[1.3] ${flavor.image ? "" : "mix-blend-multiply"} ${(flavor.id === 'citrus' || flavor.id === 'coco') ? 'scale-125 origin-center' : (flavor.id === 'classic' || flavor.id === 'litro-cuadrado' || flavor.id === 'stix' || flavor.id === 'mapa') ? 'scale-110 origin-center' : ''}`}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Highlight splash banner */}
        <div 
          className="absolute top-4 right-4 bg-white border border-[#1d2c33] px-3 py-1 rounded-full text-[9px] font-chunky uppercase tracking-widest text-[#1d2c33]"
          style={{ fontSize: "11px" }}
        >
          {lang === "ES" ? (flavor.badgeTextEs || flavor.badgeText) : flavor.badgeText}
        </div>
      </div>

      {/* Label under the card */}
      <div className="mt-5 text-center px-2">
        <h3 className="font-chunky text-base sm:text-lg font-black uppercase tracking-wider text-[#1d2c33] group-hover:text-amber-500 transition-colors duration-200">
          {flavor.name}
        </h3>
        
        <div className="flex items-center justify-center gap-2 mt-1">
          <span 
            className="font-mono text-[18px] md:text-[16px] font-bold bg-[#1d2c33] text-white px-2.5 py-0.5 rounded-full border border-[#1d2c33]"
          >
            {flavor.currency || "$"}{(flavor.price !== undefined ? flavor.price : 4.50).toFixed((flavor.price !== undefined && flavor.price % 1 === 0) ? 0 : 2)}
          </span>
          <span 
            className="font-sans text-[16px] font-semibold text-[#1d2c33]/70"
            style={{ fontSize: "16px" }}
          >
            {lang === "ES" ? "Precio por Unidad" : "Price Per Unit"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
