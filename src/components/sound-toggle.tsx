"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useInteractions } from "@/components/interaction-provider";

export function SoundToggle() {
  const { soundEnabled, toggleSound } = useInteractions();

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? "Matikan efek suara antarmuka" : "Aktifkan efek suara antarmuka"}
      title={soundEnabled ? "Matikan efek suara antarmuka" : "Aktifkan efek suara antarmuka"}
      className="sound-toggle"
    >
      {soundEnabled ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
      <span className="hidden sm:inline">{soundEnabled ? "Efek suara aktif" : "Efek suara mati"}</span>
    </button>
  );
}
