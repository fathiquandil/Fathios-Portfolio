"use client";

import React from "react";
import { AnimatePresence } from "framer-motion";
import { useOS } from "@/context/OSContext";
import { BootScreen } from "@/components/os/BootScreen";
import { Desktop } from "@/components/os/Desktop";

export default function HomePage() {
  const { isBooted } = useOS();

  return (
    <AnimatePresence mode="wait">
      {!isBooted ? <BootScreen key="boot-screen" /> : <Desktop key="desktop-shell" />}
    </AnimatePresence>
  );
}
