"use client";

import { useEffect, useRef, useState } from "react";

export default function CursorTracker() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef   = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(true); // default true — SSR safe

  useEffect(() => {
    // Touch device check — pointer: fine = mouse, pointer: coarse = touch
    const isMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setIsTouch(!isMouse);
  }, []);

  useEffect(() => {
    if (isTouch) return; // touch device par kuch mat karo

    let mx = -100, my = -100, rx = -100, ry = -100;

    if (cursorRef.current) cursorRef.current.style.opacity = "0";
    if (ringRef.current)   ringRef.current.style.opacity = "0";

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "1";
        cursorRef.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      }
    };

    window.addEventListener("mousemove", onMouseMove);

    let rafId: number;
    const animateRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.opacity = "1";
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };
    animateRing();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [isTouch]);

  // Touch device par kuch render hi mat karo
  if (isTouch) return null;

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={ringRef}   className="cursor-ring" />
    </>
  );
}