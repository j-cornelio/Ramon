/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";

export default function RotatingBadge() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative w-[130px] h-[130px] sm:w-[150px] sm:h-[150px] flex items-center justify-center select-none pointer-events-auto"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Rotating outer ring container */}
      <motion.div
        animate={{ rotate: hovered ? -360 : 360 }}
        transition={{
          repeat: Infinity,
          duration: hovered ? 4 : 15,
          ease: "linear",
        }}
        className="w-full h-full"
      >
        <svg viewBox="0 0 160 160" className="w-full h-full overflow-visible">
          <defs>
            {/* The invisible circle path text will curl around */}
            <path
              id="badgeCirclePath"
              d="M 80, 80 m -62, 0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0"
            />
          </defs>

          {/* Optional dashed border accent */}
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#1d2c33"
            strokeWidth="1.5"
            strokeDasharray="4, 4"
            opacity="0.5"
          />

          {/* Glowing/accent circle backing under text */}
          <circle
            cx="80"
            cy="80"
            r="54"
            fill="none"
            stroke="#1d2c33"
            strokeWidth="1"
            opacity="0.1"
          />

          {/* Curving text along path */}
          <text className="font-chunky text-[11.5px] uppercase tracking-[0.14em]" fill="#1d2c33">
            <textPath href="#badgeCirclePath" startOffset="0%">
              • PURE & HONEST • PURE & HONEST • PURE & HONEST • PURE & HONEST
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* Static Central Arrow Panel */}
      <motion.div
        animate={{
          scale: hovered ? 1.12 : 1,
          y: hovered ? [0, 4, 0] : 0,
        }}
        transition={{
          y: { repeat: Infinity, duration: 0.8, ease: "easeInOut" },
          scale: { duration: 0.2 },
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        {/* Central arrow disk or pure arrow */}
        <div className="w-[44px] h-[44px] sm:w-[50px] sm:h-[50px] bg-white border-2 border-[#1d2c33] rounded-full flex items-center justify-center shadow-md">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1d2c33"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 sm:w-6 sm:h-6 text-[#1d2c33]"
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
