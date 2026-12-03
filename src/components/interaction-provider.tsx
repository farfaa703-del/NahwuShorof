"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type SoundCue = "select" | "complete" | "perfect" | "error";
type InteractionContextValue = {
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (cue: SoundCue) => void;
};

const InteractionContext = createContext<InteractionContextValue | null>(null);
const STORAGE_KEY = "nahwu-sharaf-sound-enabled";

export function InteractionProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      setSoundEnabled(window.localStorage.getItem(STORAGE_KEY) === "true");
    } catch {
      setSoundEnabled(false);
    }
  }, []);

  const toggleSound = useCallback(() => {
    const next = !soundEnabled;
    setSoundEnabled(next);

    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Preferensi tetap berlaku selama sesi ini jika storage tidak tersedia.
    }

    // AudioContext dibuat/dilanjutkan hanya setelah klik pengguna (user gesture).
    try {
      const AudioContextConstructor = window.AudioContext;
      if (!AudioContextConstructor) return;

      const context =
        audioContextRef.current ?? new AudioContextConstructor();
      audioContextRef.current = context;

      if (next && context.state === "suspended") {
        void context.resume().catch(() => {
          // Browser dapat menolak audio; fitur belajar tetap berjalan.
        });
      } else if (!next && context.state === "running") {
        void context.suspend().catch(() => {
          // Tombol mute tetap mengubah preferensi meski suspend gagal.
        });
      }
    } catch {
      // Audio adalah fitur tambahan dan tidak boleh menghambat pembelajaran.
    }
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      const context = audioContextRef.current;
      audioContextRef.current = null;
      if (context && context.state !== "closed") {
        void context.close().catch(() => {
          // Ignore cleanup errors during navigation/unmount.
        });
      }
    };
  }, []);

  const playSound = useCallback(
    (cue: SoundCue) => {
      if (!soundEnabled || typeof window === "undefined") return;

      try {
        const AudioContextConstructor = window.AudioContext;
        if (!AudioContextConstructor) return;

        const context =
          audioContextRef.current ?? new AudioContextConstructor();
        audioContextRef.current = context;

        if (context.state === "suspended") {
          void context.resume().catch(() => {
            // Browser may require another explicit user interaction.
          });
        }

        const patterns: Record<SoundCue, Array<{ frequency: number; start: number; duration: number; type?: OscillatorType }>> = {
          select: [{ frequency: 520, start: 0, duration: 0.055, type: "sine" }],
          complete: [
            { frequency: 523.25, start: 0, duration: 0.11 },
            { frequency: 659.25, start: 0.12, duration: 0.11 },
            { frequency: 783.99, start: 0.24, duration: 0.16 },
          ],
          perfect: [
            { frequency: 523.25, start: 0, duration: 0.12 },
            { frequency: 659.25, start: 0.13, duration: 0.12 },
            { frequency: 783.99, start: 0.26, duration: 0.12 },
            { frequency: 1046.5, start: 0.39, duration: 0.22 },
          ],
          error: [
            { frequency: 280, start: 0, duration: 0.09, type: "triangle" },
            { frequency: 210, start: 0.1, duration: 0.12, type: "triangle" },
          ],
        };

        const now = context.currentTime;
        patterns[cue].forEach(({ frequency, start, duration, type }) => {
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          const startAt = now + start;
          const endAt = startAt + duration;

          oscillator.type = type ?? "sine";
          oscillator.frequency.setValueAtTime(frequency, startAt);
          gain.gain.setValueAtTime(0.0001, startAt);
          gain.gain.exponentialRampToValueAtTime(0.045, startAt + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, endAt);

          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(startAt);
          oscillator.stop(endAt + 0.025);
        });
      } catch {
        // Audio is decorative; never block learning if the browser disallows it.
      }
    },
    [soundEnabled]
  );

  return (
    <InteractionContext.Provider value={{ soundEnabled, toggleSound, playSound }}>
      {children}
    </InteractionContext.Provider>
  );
}

export function useInteractions() {
  const context = useContext(InteractionContext);
  if (!context) {
    throw new Error("useInteractions must be used inside InteractionProvider");
  }
  return context;
}
