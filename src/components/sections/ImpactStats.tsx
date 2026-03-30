"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const stats = [
  { value: "6.8", suffix: "GW+", label: "Developed Capacity" },
  { value: "18", suffix: "", label: "Countries Active" },
  { value: "120", suffix: "+", label: "Projects Completed" },
  { value: "9.5", suffix: "M", label: "Tons CO₂ Reduced/Yr" },
];

export default function ImpactStats() {
  const compRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".stat-item", {
      scrollTrigger: {
        trigger: compRef.current,
        start: "top 80%",
      },
      y: 40,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: "power3.out",
    });
  }, { scope: compRef });

  return (
    <section ref={compRef} className="bg-surface py-16 lg:py-20 xl:py-24 border-y border-accent/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-8 divide-x-0 md:divide-x divide-accent/30 text-center md:text-left">
          {stats.map((stat, i) => (
            <div key={i} className={`stat-item flex flex-col items-center md:items-start ${i !== 0 ? "md:pl-10" : ""}`}>
              <div className="flex items-baseline gap-1 text-primary">
                <span className="font-heading font-extrabold text-4xl md:text-6xl tracking-tighter">
                  {stat.value}
                </span>
                <span className="font-heading font-bold text-xl md:text-3xl text-secondary">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-4 text-body text-xs md:text-sm uppercase tracking-widest font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
