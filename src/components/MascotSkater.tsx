/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, useAnimation } from "motion/react";

export default function MascotSkater() {
  const controls = useAnimation();
  const [isFlipping, setIsFlipping] = useState(false);
  const [bubbleText, setBubbleText] = useState("");
  const [showBubble, setShowBubble] = useState(false);

  const expressions = [
    "KICKFLIP! 🛹",
    "CHiLLO VIBES! 🤘",
    "OLLIE UP! 🔥",
    "COFFEE POWER! ⚡",
    "SKATE OR BREW! ☕",
    "YEAAAH! 🎉"
  ];

  const handleSkaterClick = async () => {
    if (isFlipping) return;
    setIsFlipping(true);

    // Pick a random cool skater slogan
    const randomText = expressions[Math.floor(Math.random() * expressions.length)];
    setBubbleText(randomText);
    setShowBubble(true);

    // Trigger sweet skateboard flip animations!
    await controls.start({
      y: [0, -90, -110, -50, 0],
      rotate: [0, -10, 360, 370, 360],
      scaleX: [1, 0.9, 1.05, 1],
      scaleY: [1, 1.15, 0.9, 1],
      transition: {
        duration: 0.8,
        times: [0, 0.25, 0.6, 0.82, 1],
        ease: "easeInOut"
      }
    });

    setIsFlipping(false);
    setTimeout(() => {
      setShowBubble(false);
    }, 1800);
  };

  return (
    <div className="relative select-none flex flex-col items-center">
      {/* Speech bubble */}
      {showBubble && (
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: -10 }}
          className="absolute -top-16 right-4 sm:-top-20 sm:right-10 bg-white border-2 border-[#1d2c33] px-3 py-1.5 rounded-2xl shadow-md text-xs font-chunky text-[#1d2c33] z-20 whitespace-nowrap"
        >
          {bubbleText}
          <div className="absolute bottom-[-6px] right-6 w-2.5 h-2.5 bg-white border-r-2 border-b-2 border-[#1d2c33] transform rotate-45"></div>
        </motion.div>
      )}

      {/* Skater character wrapper */}
      <motion.div
        animate={controls}
        whileHover={{ scale: 1.03, y: -5 }}
        onClick={handleSkaterClick}
        className="cursor-pointer relative filter drop-shadow-[4px_6px_0px_rgba(29,44,51,0.15)] flex flex-col items-center"
        style={{ originY: "90%" }}
      >
        {/* Animated idle float */}
        <motion.div
          animate={{
            y: [0, -4, 0],
            rotate: [1, -1.5, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-[180px] h-[190px] sm:w-[220px] sm:h-[230px] relative pointer-events-auto"
        >
          <svg
            viewBox="0 0 240 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* 1. Behind wheels shadow */}
            <ellipse cx="120" cy="245" rx="55" ry="6" fill="#1d2c33" fillOpacity="0.25" />

            {/* 2. Red Skateboard representation */}
            {/* Skateboard Deck */}
            <g id="skateboard_deck" style={{ transformOrigin: "120px 225px" }}>
              {/* Back kicktail and nose gradient shadow */}
              <path
                d="M 50,215 C 38,206 50,229 65,232 L 180,226 C 200,224 216,215 208,202 C 201,192 185,212 170,216"
                stroke="#1d2c33"
                strokeWidth="4"
                strokeLinecap="round"
                fill="#bd1e24"
              />
              {/* Wooden sandwich layers */}
              <path
                d="M 52,217 L 180,219"
                stroke="#ffde17"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 54,219 L 175,221"
                stroke="#00a651"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Main Deck Face */}
              <path
                d="M 45,213 C 35,202 55,224 75,226 L 180,218 C 198,216 215,202 205,190 C 196,180 185,205 170,210 Z"
                fill="#ed1c24"
                stroke="#1d2c33"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Grip tape stripes or pattern */}
              <path d="M 120,215 L 145,213" stroke="#ffd11a" strokeWidth="2" strokeLinecap="round" />
              <circle cx="95" cy="221" r="2" fill="#fff" />
              <circle cx="102" cy="220" r="2" fill="#fff" />
              <circle cx="155" cy="216" r="2" fill="#fff" />
              <circle cx="162" cy="215" r="2" fill="#fff" />

              {/* Wheels details */}
              {/* Front Wheel Left */}
              <circle cx="85" cy="235" r="12" fill="#fff" stroke="#1d2c33" strokeWidth="3.5" />
              <circle cx="85" cy="235" r="5" fill="#ffd11a" stroke="#1d2c33" strokeWidth="2.5" />
              {/* Front Wheel Right (behind) */}
              <circle cx="104" cy="231" r="10" fill="#e6e6e6" stroke="#1d2c33" strokeWidth="3" />
              {/* Back Wheel Left */}
              <circle cx="165" cy="228" r="12" fill="#fff" stroke="#1d2c33" strokeWidth="3.5" />
              <circle cx="165" cy="228" r="5" fill="#ffd11a" stroke="#1d2c33" strokeWidth="2.5" />
              {/* Back Wheel Right (behind) */}
              <circle cx="180" cy="223" r="10" fill="#e6e6e6" stroke="#1d2c33" strokeWidth="3" />

              {/* Metal Trucks */}
              <path d="M 85,224 L 85,232" stroke="#1d2c33" strokeWidth="5.5" strokeLinecap="round"/>
              <path d="M 165,219 L 165,226" stroke="#1d2c33" strokeWidth="5.5" strokeLinecap="round"/>
            </g>

            {/* 3. Mascots character (Coffee Bean) */}
            {/* Coffee Bean Body */}
            <g id="bean_character">
              {/* Left leg connecting to skateboard */}
              <path
                d="M 100,165 C 90,195 86,210 92,219"
                stroke="#1d2c33"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Right leg connecting to skateboard */}
              <path
                d="M 155,160 C 160,185 162,204 152,216"
                stroke="#1d2c33"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Shoes Left */}
              <path
                d="M 80,216 C 80,210 95,210 100,214 C 105,218 102,226 90,226 C 80,226 78,220 80,216 Z"
                fill="#f15a24"
                stroke="#1d2c33"
                strokeWidth="3.5"
              />
              <path d="M 80,222 L 95,222" stroke="#fff" strokeWidth="2" />

              {/* Shoes Right */}
              <path
                d="M 144,213 C 144,207 159,207 163,211 C 167,215 164,222 153,222 C 144,222 142,217 144,213 Z"
                fill="#f15a24"
                stroke="#1d2c33"
                strokeWidth="3.5"
              />
              <path d="M 144,218 L 157,218" stroke="#fff" strokeWidth="2" />

              {/* Left arm balancing back */}
              <path
                d="M 68,125 C 44,130 18,154 26,168"
                stroke="#1d2c33"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Left Hand Glove */}
              <path
                d="M 23,165 C 18,162 14,172 18,175 C 22,178 30,172 28,166"
                fill="#fff"
                stroke="#1d2c33"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Right arm waving peace sign */}
              <path
                d="M 175,115 C 195,108 215,84 210,75"
                stroke="#1d2c33"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Right Hand Glove waving Peace/Victory hand */}
              <g id="hand_peace">
                {/* Glove Cuff */}
                <ellipse cx="206" cy="74" rx="6" ry="4" fill="#fff" stroke="#1d2c33" strokeWidth="3" transform="rotate(-15, 206, 74)" />
                {/* Glove hand + fingers base */}
                <path
                  d="M 204,74 C 200,68 206,60 212,62 C 218,64 218,72 210,76 Z"
                  fill="#fff"
                  stroke="#1d2c33"
                  strokeWidth="3"
                />
                {/* Victory Finger 1 (Index) */}
                <path
                  d="M 208,62 C 206,50 213,44 216,48 C 219,52 214,60 211,62"
                  fill="#fff"
                  stroke="#1d2c33"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Victory Finger 2 (Middle) */}
                <path
                  d="M 213,62 C 215,48 224,47 226,52 C 228,57 218,64 214,64"
                  fill="#fff"
                  stroke="#1d2c33"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Thumb */}
                <path
                  d="M 203,71 C 196,73 194,66 200,65"
                  stroke="#1d2c33"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>

              {/* Main Coffee Bean Shell - Perfect oval slightly angled */}
              <g style={{ transformOrigin: "125px 125px" }}>
                {/* The Bean Body */}
                <ellipse
                  cx="124"
                  cy="124"
                  rx="58"
                  ry="74"
                  fill="#b75c37"
                  stroke="#1d2c33"
                  strokeWidth="5"
                  transform="rotate(14, 124, 124)"
                />

                {/* The Characteristic Coffee Bean Crease down the center */}
                <path
                  d="M 116,51 C 104,75 138,110 126,145 C 118,168 132,185 136,197"
                  stroke="#873c1c"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 117,54 C 105,76 137,110 125,145 C 117,168 131,185 135,195"
                  stroke="#1d2c33"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Big Cartoon Eyes */}
                {/* Left Eye */}
                <ellipse cx="98" cy="112" rx="14" ry="18" fill="#fff" stroke="#1d2c33" strokeWidth="3.5" />
                <circle cx="102" cy="112" r="5.5" fill="#1d2c33" />
                <circle cx="104" cy="109" r="2.2" fill="#fff" />

                {/* Right Eye */}
                <ellipse cx="138" cy="108" rx="14" ry="18" fill="#fff" stroke="#1d2c33" strokeWidth="3.5" />
                <circle cx="136" cy="108" r="5.5" fill="#1d2c33" />
                <circle cx="138" cy="105" r="2.2" fill="#fff" />

                {/* Cute Cheeks */}
                <ellipse cx="80" cy="125" rx="7" ry="4" fill="#d95454" fillOpacity="0.45" />
                <ellipse cx="152" cy="119" rx="7" ry="4" fill="#d95454" fillOpacity="0.45" />

                {/* Sweet wide-gaping mouth */}
                <path
                  d="M 103,130 C 103,148 138,145 140,126"
                  fill="#1d2c33"
                  stroke="#1d2c33"
                  strokeWidth="2.5"
                />
                {/* Tooth detail */}
                <path
                  d="M 106,131 C 112,137 125,137 131,131 L 106,131 Z"
                  fill="#fff"
                />
                {/* Smiling Underline Accent */}
                <path
                  d="M 100,128 C 101,125 106,125 107,128"
                  stroke="#1d2c33"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 139,124 C 140,121 144,122 144,125"
                  stroke="#1d2c33"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </svg>
        </motion.div>
      </motion.div>

      {/* Skater caption */}
      <span className="text-[10px] font-mono tracking-widest text-[#1d2c33]/40 mt-1 uppercase pointer-events-none">
        Click to kickflip!
      </span>
    </div>
  );
}
