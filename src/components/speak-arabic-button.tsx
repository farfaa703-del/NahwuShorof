"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

type SpeakArabicButtonProps = {
  text: string;
  lang?: string;
  rate?: number;
  label?: string;
};

// Keep only one speech utterance active across all buttons on the page.
let activeSpeechStop: (() => void) | null = null;

export function SpeakArabicButton({
  text,
  lang = "ar-SA",
  rate = 0.82,
  label = "Dengarkan pelafalan bahasa Arab",
}: SpeakArabicButtonProps) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [status, setStatus] = useState("");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      setSupported(false);
      setStatus("Browser ini belum mendukung fitur pelafalan otomatis.");
      return;
    }

    const synthesis = window.speechSynthesis;
    setSupported(true);

    const loadVoices = () => setVoices(synthesis.getVoices());
    loadVoices();
    synthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      synthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  useEffect(() => {
    return () => {
      // Stop only the utterance owned by this component when it unmounts.
      stopRef.current?.();
    };
  }, []);

  function handleSpeak() {
    if (!supported || typeof window === "undefined") return;

    const synthesis = window.speechSynthesis;

    if (speaking) {
      stopRef.current?.();
      return;
    }

    // Avoid overlapping speech when several lesson/quiz buttons are present.
    activeSpeechStop?.();
    synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = 1;

    const availableVoices = voices.length ? voices : synthesis.getVoices();
    const languageCode = lang.toLowerCase().split("-")[0];
    const selectedVoice =
      availableVoices.find(
        (voice) => voice.lang.toLowerCase() === lang.toLowerCase()
      ) ??
      availableVoices.find((voice) =>
        voice.lang.toLowerCase().startsWith(languageCode)
      );

    if (selectedVoice) utterance.voice = selectedVoice;

    const stopThisUtterance = () => {
      if (utteranceRef.current !== utterance) return;

      synthesis.cancel();
      utteranceRef.current = null;
      stopRef.current = null;
      if (activeSpeechStop === stopThisUtterance) activeSpeechStop = null;
      setSpeaking(false);
      setStatus("Pelafalan dihentikan.");
    };

    utteranceRef.current = utterance;
    stopRef.current = stopThisUtterance;
    activeSpeechStop = stopThisUtterance;

    utterance.onstart = () => {
      setSpeaking(true);
      setStatus("Pelafalan sedang diputar.");
    };

    utterance.onend = () => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      stopRef.current = null;
      if (activeSpeechStop === stopThisUtterance) activeSpeechStop = null;
      setSpeaking(false);
      setStatus("Pelafalan selesai.");
    };

    utterance.onerror = (event) => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      stopRef.current = null;
      if (activeSpeechStop === stopThisUtterance) activeSpeechStop = null;
      setSpeaking(false);
      setStatus(
        event.error === "canceled"
          ? "Pelafalan dihentikan."
          : "Audio tidak dapat diputar. Periksa dukungan suara pada perangkat Anda."
      );
    };

    setSpeaking(true);
    setStatus("Menyiapkan pelafalan.");
    try {
      synthesis.speak(utterance);
    } catch {
      utteranceRef.current = null;
      stopRef.current = null;
      if (activeSpeechStop === stopThisUtterance) activeSpeechStop = null;
      setSpeaking(false);
      setStatus("Audio tidak dapat diputar pada perangkat ini.");
    }
  }

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleSpeak}
        disabled={!supported}
        className="speak-arabic-button"
        aria-label={speaking ? `Hentikan: ${label}` : label}
        aria-pressed={speaking}
        title={
          !supported
            ? "Browser belum mendukung pelafalan otomatis"
            : speaking
              ? "Hentikan audio"
              : "Dengarkan pelafalan menggunakan suara perangkat"
        }
      >
        {speaking ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}
        <span>{speaking ? "Hentikan" : "Dengarkan"}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {status}
      </span>
    </div>
  );
}
