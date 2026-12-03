"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

export function Hero3DVisual() {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (x - 0.5) * 13;
    const rotateX = (0.5 - y) * 10;

    event.currentTarget.style.setProperty("--tilt-x", `${rotateX}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${rotateY}deg`);
  }

  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div
      className="hero-3d-stage"
      role="img"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label="Ilustrasi buku pembelajaran Nahwu dan Sharaf"
    >
      <div className="hero-3d-glow" aria-hidden="true" />
      <div className="hero-3d-card" aria-hidden="true">
        <Image
          src="/illustrations/hero-book.svg"
          alt=""
          width={760}
          height={620}
          priority
          unoptimized
          sizes="(max-width: 767px) 92vw, 590px"
          className="hero-book-image"
        />
        <div className="hero-3d-letter hero-3d-letter-one" aria-hidden="true">نَ</div>
        <div className="hero-3d-letter hero-3d-letter-two" aria-hidden="true">صَ</div>
        <div className="hero-3d-chip hero-3d-chip-top">
          <span className="hero-chip-dot" /> Belajar interaktif
        </div>
        <div className="hero-3d-chip hero-3d-chip-bottom">
          <span className="hero-chip-icon">✦</span> Nahwu · Sharaf
        </div>
        <div className="hero-mascot-wrap" aria-hidden="true">
          <span className="hero-mascot-speech">Siap belajar?</span>
          <Image
            src="/illustrations/mascot.svg"
            alt=""
            width={116}
            height={116}
            unoptimized
            className="hero-mascot-image"
          />
        </div>
      </div>
      <div className="hero-3d-orbit hero-3d-orbit-one" aria-hidden="true" />
      <div className="hero-3d-orbit hero-3d-orbit-two" aria-hidden="true" />
    </div>
  );
}
