/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "motion/react";
import { Children, useEffect, useMemo, useState } from "react";
import { useSliderContext } from "./SliderProvider";

type SlideItem = {
  key: string;
  node: React.ReactNode;
};

export default function Slider({ children }: { children: React.ReactNode }) {
  const count = Children.count(children);
  const OFFSET = 40;
  const { setActive } = useSliderContext();

  const initial = useMemo<SlideItem[]>(() => {
    return Children.toArray(children).map((node, i) => {
      const k =
        typeof node === "object" &&
        node &&
        "key" in (node as any) &&
        (node as any).key != null
          ? String((node as any).key)
          : "slide-" + i;
      return { key: k, node };
    });
  }, [children]);

  const [order, setOrder] = useState(initial);
  const [targetSlideKey, setTargetSlideKey] = useState<string | null>(null);

  function next() {
    setOrder((prev) => {
      const arr = [...prev];
      const first = arr.shift();
      if (first) arr.push(first);
      return arr;
    });
  }

  function moveSlideToFront(key: string) {
    setTargetSlideKey(key);
  }

  function prev() {
    setOrder((prev) => {
      const arr = [...prev];
      const last = arr.pop();
      if (last) arr.unshift(last);
      return arr;
    });
  }

  useEffect(() => {
    setActive(order[0]?.key.slice(2) ?? null);
  }, [order, setActive]);

  useEffect(() => {
    if (!targetSlideKey || order[0]?.key === targetSlideKey) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      next();
    }, 150);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [order, targetSlideKey]);

  useEffect(() => {
    if (!targetSlideKey || order[0]?.key !== targetSlideKey) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setTargetSlideKey(null);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [order, targetSlideKey]);

  return (
    <>
      <motion.div
        layout
        className="relative bg-[#424242] w-full h-screen flex items-center justify-center"
      >
        {order.map((slide, i) => (
          <motion.div
            key={slide.key}
            onClick={() => {
              if (i !== 0) {
                moveSlideToFront(slide.key);
              }
            }}
            animate={{
              x: (count - 1 - i) * OFFSET,
              filter: i
                ? `brightness(${Math.max(60, 100 - i * 20)}%)`
                : "brightness(100%)",
            }}
            transition={{ type: "tween", duration: 0.5 }}
            style={{
              width: `calc(100% - ${OFFSET * (count - 1)}px)`,
              boxShadow:
                i === 0
                  ? "-28px 0 64px rgba(0, 0, 0, 0.4)"
                  : "-18px 0 36px rgba(0, 0, 0, 0.4)",
              zIndex: count - i,
            }}
            className={`h-full absolute top-0 left-0 ${i !== 0 ? "cursor-pointer" : ""}`}
          >
            {slide.node}
          </motion.div>
        ))}
      </motion.div>
      <div
        onClick={() => {
          next();
        }}
      >
        Next
      </div>
      <div
        onClick={() => {
          prev();
        }}
      >
        Prev
      </div>
    </>
  );
}
