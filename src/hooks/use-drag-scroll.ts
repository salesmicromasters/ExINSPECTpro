"use client";

import { useRef, useState, useCallback, useEffect } from "react";

interface UseDragScrollOptions {
  direction?: "horizontal" | "vertical" | "both";
  speed?: number;
}

export function useDragScroll<T extends HTMLElement = HTMLDivElement>(options: UseDragScrollOptions = {}) {
  const { direction = "horizontal", speed = 1.2 } = options;
  const ref = useRef<T | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const isDown = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const scrollLeft = useRef(0);
  const scrollTop = useRef(0);
  const hasMoved = useRef(false);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    // Don't drag if clicking directly on buttons or inputs unless dragging explicitly
    const target = e.target as HTMLElement;
    if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT") {
      return;
    }

    isDown.current = true;
    hasMoved.current = false;
    startX.current = e.pageX - ref.current.offsetLeft;
    startY.current = e.pageY - ref.current.offsetTop;
    scrollLeft.current = ref.current.scrollLeft;
    scrollTop.current = ref.current.scrollTop;
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDown.current || !ref.current) return;
    const x = e.pageX - ref.current.offsetLeft;
    const y = e.pageY - ref.current.offsetTop;
    const walkX = (x - startX.current) * speed;
    const walkY = (y - startY.current) * speed;

    if (Math.abs(walkX) > 4 || Math.abs(walkY) > 4) {
      if (!isDragging) setIsDragging(true);
      hasMoved.current = true;
    }

    if (direction === "horizontal" || direction === "both") {
      ref.current.scrollLeft = scrollLeft.current - walkX;
    }
    if (direction === "vertical" || direction === "both") {
      ref.current.scrollTop = scrollTop.current - walkY;
    }
  }, [direction, speed, isDragging]);

  const onMouseUp = useCallback(() => {
    isDown.current = false;
    setTimeout(() => {
      setIsDragging(false);
      hasMoved.current = false;
    }, 50);
  }, []);

  const onMouseLeave = useCallback(() => {
    isDown.current = false;
    setIsDragging(false);
  }, []);

  const onClickCapture = useCallback((e: React.MouseEvent) => {
    // If the mouse was dragged significantly, prevent accidental button clicks
    if (hasMoved.current) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, []);

  return {
    ref,
    isDragging,
    events: {
      onMouseDown,
      onMouseMove,
      onMouseUp,
      onMouseLeave,
      onClickCapture,
    },
    className: isDragging ? "cursor-grabbing select-none" : "cursor-grab",
  };
}
