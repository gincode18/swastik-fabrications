"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionLayer() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const cursorX = useSpring(pointerX, { stiffness: 420, damping: 32, mass: 0.25 });
  const cursorY = useSpring(pointerY, { stiffness: 420, damping: 32, mass: 0.25 });
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const move = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      const target = event.target as HTMLElement | null;
      setActive(Boolean(target?.closest("a, button, summary")));
    };

    const leave = () => {
      pointerX.set(-100);
      pointerY.set(-100);
      setActive(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [pointerX, pointerY, reduceMotion]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      {!reduceMotion && (
        <motion.div
          className="cursor-halo"
          data-active={active}
          style={{ x: cursorX, y: cursorY }}
          aria-hidden="true"
        />
      )}
      <div className="grain-layer" aria-hidden="true" />
    </>
  );
}

export function HeroVideo() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const opacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 0.78, 0.5]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduceMotion) {
      video.pause();
      video.currentTime = 0;
      return;
    }

    void video.play().catch(() => {
      // Autoplay may be blocked by browser policy; the poster remains visible.
    });
  }, [reduceMotion]);

  return (
    <motion.div
      ref={ref}
      className="hero-video-wrap"
      initial={reduceMotion ? false : { clipPath: "inset(8% 8% 8% 8%)", scale: 0.98 }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
      transition={{ duration: 1.35, ease }}
    >
      <motion.video
        ref={videoRef}
        className="hero-video"
        style={reduceMotion ? undefined : { y, scale, opacity }}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/showreel-poster.jpg"
        aria-hidden="true"
      >
        <source src="/swastik-showreel.mp4" type="video/mp4" />
      </motion.video>
    </motion.div>
  );
}

export function HeroTitle() {
  const reduceMotion = useReducedMotion();
  const lines = [
    { text: "Structures built", accent: false },
    { text: "for", accent: false },
    { text: "grand celebrations.", accent: true },
  ];

  return (
    <h1 id="hero-title" className="display-title hero-title max-w-5xl text-balance">
      {lines.map((line, index) => (
        <span className="hero-line-mask" key={line.text}>
          <motion.span
            className={line.accent ? "hero-line hero-line-accent" : "hero-line"}
            initial={reduceMotion ? false : { y: "115%", rotate: 2.5 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1.05, delay: 0.28 + index * 0.11, ease }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  distance = 48,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  immediate?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={reduceMotion ? false : { opacity: 0, y: distance }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.82, delay, ease }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.82, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function MediaReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 1.15, ease }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxMedia({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.07, 1.02, 1.07]);

  return (
    <div ref={ref} className={className}>
      <motion.div className="parallax-media-inner" style={reduceMotion ? undefined : { y, scale }}>
        {children}
      </motion.div>
    </div>
  );
}

export function KineticBand() {
  const reduceMotion = useReducedMotion();
  const text = "ENGINEERING • SCALE • CRAFT • CELEBRATION • ";

  return (
    <div className="kinetic-band" aria-label="Engineering, scale, craft, celebration">
      <motion.div
        className="kinetic-track"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <span>{text}</span><span>{text}</span><span>{text}</span><span>{text}</span>
      </motion.div>
    </div>
  );
}

export function CountUpLabel({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      initial={reduceMotion ? false : { opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay, ease }}
    >
      {children}
    </motion.span>
  );
}
