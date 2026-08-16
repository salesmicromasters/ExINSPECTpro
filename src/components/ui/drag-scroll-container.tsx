"use client";

import React from "react";
import { useDragScroll } from "@/hooks/use-drag-scroll";
import { cn } from "@/lib/utils";

interface DragScrollContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "horizontal" | "vertical" | "both";
  speed?: number;
  children: React.ReactNode;
}

export const DragScrollContainer = React.forwardRef<HTMLDivElement, DragScrollContainerProps>(
  ({ className, direction = "horizontal", speed = 1.3, children, ...props }, forwardedRef) => {
    const { ref, isDragging, events } = useDragScroll<HTMLDivElement>({ direction, speed });

    // Handle merged refs if external ref provided
    const setRef = (node: HTMLDivElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        (forwardedRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    };

    return (
      <div
        ref={setRef}
        {...events}
        className={cn(
          "w-full overflow-x-auto no-scrollbar",
          isDragging ? "cursor-grabbing select-none" : "cursor-grab",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

DragScrollContainer.displayName = "DragScrollContainer";
