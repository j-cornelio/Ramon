/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function ChilloLogo() {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: -2 }}
      transition={{ type: "spring", stiffness: 350, damping: 10 }}
      className="cursor-pointer select-none py-1 pointer-events-auto flex items-center gap-2 sm:gap-3"
    >
      <img
        src="https://res.cloudinary.com/dkicj8zmk/image/upload/v1782401447/mama_logo_amqjvj.png"
        alt="Artesanía Santiago Logo"
        className="h-9 sm:h-11 w-auto object-contain rounded-lg"
        referrerPolicy="no-referrer"
      />
      <div className="font-pliant text-[18px] sm:text-2xl text-black tracking-wider uppercase flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 leading-none">
        <span>ARTESANIA</span>
        <span>SANTIAGO</span>
      </div>
    </motion.div>
  );
}
