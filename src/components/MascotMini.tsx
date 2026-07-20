/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function MascotMini() {
  return (
    <div className="absolute -top-[34px] left-[55%] -translate-x-1/2 w-9 h-9 pointer-events-none select-none">
      <motion.div
        animate={{
          y: [0, -3, 1, -2, 0],
          rotate: [-2, 3, -1, 2, -2],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="w-full h-full relative"
      >
        {/* Animated Spin Propeller */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{
            duration: 0.25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-1.5 left-1/2 -ml-3 w-6 h-0.5 bg-[#1d2c33] rounded-full z-10"
          style={{ originX: "50%", originY: "50%" }}
        />
        {/* Tiny connection pole */}
        <div className="absolute top-[-2px] left-1/2 -ml-0.5 w-[3px] h-1 bg-[#1d2c33]" />

        {/* Small Coffee Bean Body */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Bean Shape */}
          <ellipse
            cx="20"
            cy="22"
            rx="11"
            ry="14"
            fill="#b75c37"
            stroke="#1d2c33"
            strokeWidth="2.5"
            transform="rotate(10, 20, 22)"
          />
          {/* Crease */}
          <path
            d="M 18,10 C 15,14 23,22 19,30"
            stroke="#1d2c33"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tiny Wings */}
          {/* Left Wing */}
          <path
            d="M 10,22 C 3,20 1,14 4,12 C 7,10 11,16 11,21"
            fill="#fff"
            stroke="#1d2c33"
            strokeWidth="1.8"
            className="origin-right"
            style={{
              animation: "sway 0.2s ease-in-out infinite alternate"
            }}
          />
          {/* Right Wing */}
          <path
            d="M 30,22 C 37,20 39,14 36,12 C 33,10 29,16 29,21"
            fill="#fff"
            stroke="#1d2c33"
            strokeWidth="1.8"
            className="origin-left"
            style={{
              animation: "sway 0.2s ease-in-out infinite alternate-reverse"
            }}
          />

          {/* Tiny Face */}
          <circle cx="16" cy="18" r="1.5" fill="#1d2c33" />
          <circle cx="24" cy="17" r="1.5" fill="#1d2c33" />
          <path
            d="M 18,22 Q 20,24 22,22"
            stroke="#1d2c33"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Hanging rope or dangle indicator line */}
        <div className="absolute bottom-[-18px] left-1/2 -ml-0.25 w-[1.5px] h-[18px] border-l border-dashed border-[#1d2c33]/40" />
      </motion.div>
    </div>
  );
}
