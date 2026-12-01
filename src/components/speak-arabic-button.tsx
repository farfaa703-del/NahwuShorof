"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function SpeakArabicButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      "SpeechSynthesisUtterance" in window
    );

    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function handleSpeak() {
    if (!supported || typeof window === "undefined") return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ar-SA";
    utterance.rate = 0.82;
    utterance.pitch = 1;

    const arabicVoice = window.speechSynthesis
      .getVoices()
      .find((voice) => voice.lang.toLowerCase().startsWith("ar"));

    if (arabicVoice) utterance.voice = arabicVoice;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={handleSpeak}
      className="speak-arabic-button"
      aria-label={speaking ? "Hentikan pelafalan" : "Dengarkan pelafalan bahasa Arab"}
      aria-pressed={speaking}
      title={speaking ? "Hentikan audio" : "Dengarkan pelafalan (suara perangkat)"}
    >
      {speaking ? <VolumeX size={17} /> : <Volume2 size={17} />}
      <span>{speaking ? "Hentikan" : "Dengarkan"}</span>
    </button>
  );
}
