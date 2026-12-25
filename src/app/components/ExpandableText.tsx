"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

type ExpandableTextProps = {
  text: string;
  lines: 3 | 4 | 5;
  className: string;
  containerClassName?: string;
  expandedClassName?: string;
  style?: CSSProperties;
  /** When true, clamping and the Show more button are disabled on md screens and above (768px+). */
  mobileOnly?: boolean;
  moreBelow?: boolean;
};

const lineClampClasses = {
  3: "line-clamp-3",
  4: "line-clamp-4",
  5: "line-clamp-5",
};

export function ExpandableText({
  text,
  lines,
  className,
  containerClassName = "",
  expandedClassName = "",
  style,
  mobileOnly = false,
  moreBelow = false,
}: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const visibleTextRef = useRef<HTMLParagraphElement>(null);
  const measureTextRef = useRef<HTMLParagraphElement>(null);
  const textId = useId();

  useEffect(() => {
    const mdBreakpoint = 768;

    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= mdBreakpoint);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  useEffect(() => {
    const measureOverflow = () => {
      if (mobileOnly && isDesktop) {
        setCanExpand(false);
        return;
      }

      const measureElement = measureTextRef.current;
      const visibleElement = visibleTextRef.current;
      if (!measureElement || !visibleElement) return;

      const lineHeight = Number.parseFloat(window.getComputedStyle(measureElement).lineHeight);
      const collapsedHeight = Number.isNaN(lineHeight)
        ? visibleElement.clientHeight
        : lineHeight * lines;
      setCanExpand(measureElement.scrollHeight > collapsedHeight + 1);
    };

    measureOverflow();
    const resizeObserver = new ResizeObserver(measureOverflow);
    const container = measureTextRef.current?.parentElement;
    if (container) resizeObserver.observe(container);
    window.addEventListener("resize", measureOverflow);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measureOverflow);
    };
  }, [lines, text, mobileOnly, isDesktop]);

  const shouldClamp = !(mobileOnly && isDesktop);
  const moreBelowVisible = moreBelow && canExpand && shouldClamp;
  const toggleButton = (
    <button
      type="button"
      aria-controls={textId}
      aria-expanded={expanded}
      onClick={() => setExpanded((value) => !value)}
      className={`inline-flex items-center text-sm font-semibold text-[#426b91] underline-offset-4 transition-colors hover:text-[#355875] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426b91] dark:text-[#9ab0c7] dark:hover:text-white ${
        moreBelowVisible
          ? "mt-1 mb-4"
          : "mt-2"
      }`}
    >
      {expanded ? "Show less" : "Show more"}
    </button>
  );

  return (
    <>
      <div className={`relative ${containerClassName}`}>
        <p
          ref={visibleTextRef}
          id={textId}
          className={`${className} ${shouldClamp && !expanded ? lineClampClasses[lines] : expandedClassName}`}
          style={style}
        >
          {text}
        </p>
        {moreBelowVisible && toggleButton}
        <p
          ref={measureTextRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 invisible ${className}`}
          style={style}
        >
          {text}
        </p>
      </div>
      {canExpand && !moreBelowVisible && toggleButton}
    </>
  );
}
