"use client";

import { motion } from "motion/react";
import { KickDoodle, LaptopBuddy, Orgy, SkateJesus } from "@/components/stickers";
import { ChefBuddy } from "@/components/stickers";
import { kyodoCat as KyodoCat } from "@/components/stickers";
import { PopCat } from "@/components/stickers";

export default function Home() {
  return (
    <main className="mat relative min-h-screen overflow-hidden">
      <motion.div
        drag
        dragMomentum={false}
        whileDrag={{ scale: 1.06, rotate: -3 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className="absolute left-[40%] top-[35%] cursor-grab touch-none active:cursor-grabbing"
      >
        <LaptopBuddy size={220} peel />
        <KickDoodle size={220} peel />
        <SkateJesus size={220} peel />
        <Orgy size={220} peel />
      </motion.div>
    </main>
  );
}