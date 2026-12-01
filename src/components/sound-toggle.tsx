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
      aria-label={soundEnabled ? "Matikan efek suara" : "Aktifkan efek suara"}
      title={soundEnabled ? "Matikan efek suara" : "Aktifkan efek suara"}
      className="sound-toggle"
    >
      {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
      <span className="hidden sm:inline">{soundEnabled ? "Suara aktif" : "Suara mati"}</span>
    </button>
  );
}
