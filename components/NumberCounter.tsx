"use client";
import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

const countUpConfig = {
  start: 0,
  delay: 0,
  separator: ",",
  duration: 2,
  className: "font-bold text-[1.25vw]",
};

function CountUpItem({
  end,
  label,
}: {
  end: number;
  label: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasStarted = useRef(false);
  const startRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && startRef.current) {
      startRef.current();
    }
  }, [isVisible]);

  return (
    <div ref={wrapperRef} className="flex flex-row gap-4 items-center">
      <span className="number-title">{label}</span>
      <CountUp
        {...countUpConfig}
        end={end}
        startOnMount={false}
      >
        {({ countUpRef, start }) => {
          startRef.current = start;
          return <span ref={countUpRef} className={countUpConfig.className} />;
        }}
      </CountUp>
    </div>
  );
}

const NumberCounter = () => {
  return (
    <div className="flex flex-col gap-[1.25vw] mt-[1.88vw] text-white" data-aos="fade-up" data-aos-once="false">
      <CountUpItem label="wallet" end={585211542} />
      <CountUpItem label="users" end={25211542} />
      <CountUpItem label="txs" end={45211556} />
    </div>
  );
};

export default NumberCounter;
