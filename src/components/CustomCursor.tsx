"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "hover" | "view" | "play" | "close" | "link";

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(true);
  const [hoverState, setHoverState] = useState<CursorState>("default");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.35 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device is mobile or touch-enabled
    const checkDevice = () => {
      const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      setIsMobile(isTouch);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);
    document.documentElement.classList.add("custom-cursor-active");

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Find closest ancestor with a data-cursor attribute or tag name
      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      const interactiveTarget = target.closest("a, button, [role='button'], input, textarea, select");

      if (cursorTarget) {
        const cursorValue = cursorTarget.getAttribute("data-cursor") as CursorState;
        if (["view", "play", "close", "link"].includes(cursorValue)) {
          setHoverState(cursorValue);
          return;
        }
      }

      if (interactiveTarget) {
        setHoverState("hover");
      } else {
        setHoverState("default");
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [cursorX, cursorY]);

  if (isMobile) return null;

  // Determine width/height, borderColor, and backgrounds based on state
  const getSize = () => {
    switch (hoverState) {
      case "hover":
        return 50;
      case "view":
      case "play":
      case "close":
      case "link":
        return 76;
      default:
        return 32;
    }
  };

  const getBorderColor = () => {
    switch (hoverState) {
      case "hover":
        return "rgba(255, 255, 255, 0.7)";
      case "view":
      case "play":
      case "close":
      case "link":
        return "rgba(255, 255, 255, 0.4)";
      default:
        return "rgba(255, 255, 255, 0.25)";
    }
  };

  const getBackground = () => {
    if (["view", "play", "close", "link"].includes(hoverState)) {
      return "rgba(5, 5, 5, 0.75)";
    }
    return "rgba(0, 0, 0, 0)";
  };

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[99999]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hoverState === "default" ? 1 : 0,
        }}
        transition={{ type: "tween", duration: 0.15 }}
      />
      {/* Outer Trailing Ring */}
      <motion.div
        className="fixed top-0 left-0 border rounded-full pointer-events-none z-[99998] flex items-center justify-center font-sans uppercase tracking-[0.25em] text-[8px] font-bold text-white backdrop-blur-[2px]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: getSize(),
          height: getSize(),
          backgroundColor: getBackground(),
          borderColor: getBorderColor(),
        }}
        transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
      >
        {/* State specific text */}
        {hoverState === "play" && <span>Play</span>}
        {hoverState === "view" && <span>View</span>}
        {hoverState === "close" && <span style={{ marginRight: "-0.25em" }}>Close</span>}
        {hoverState === "link" && <span>Link</span>}
      </motion.div>
    </>
  );
}
