"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { FaSolarPanel, FaWind, FaBatteryFull, FaArrowRight } from "react-icons/fa";

const sectors = [
  {
    icon: FaSolarPanel,
    title: "Utility-Scale Solar",
    desc: "Photovoltaic and concentrated solar power plants designed for maximizing yield. We handle complex EPC requirements for grid-connected mega projects.",
    href: "/services#solar"
  },
  {
    icon: FaWind,
    title: "Wind Energy",
    desc: "Onshore and offshore wind farms. Structurally robust engineering for turbines that endure extreme environmental conditions while delivering peak performance.",
    href: "/services#wind"
  },
  {
    icon: FaBatteryFull,
    title: "Energy Storage",
    desc: "Grid-scale Battery Energy Storage Systems. Essential for load leveling, peak shaving, and ensuring a resilient supply of renewable electricity.",
    href: "/services#bess"
  }
];

export default function CoreSectors() {
  const compRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".sector-card", {
      scrollTrigger: {
        trigger: compRef.current,
        start: "top 75%",
      },
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: "power3.out",
    });
  }, { scope: compRef });

  return (
    <section ref={compRef} className="bg-background py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 lg:mb-20 grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
          <div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-primary tracking-tight mb-6">
              Engineering <span className="text-secondary">Excellence</span> across core verticals.
            </h2>
          </div>
          <div className="lg:text-right">
            <p className="text-body text-lg max-w-lg lg:ml-auto leading-relaxed">
              Our multidisciplinary expertise covers the entire lifecycle of industrial renewable assets. From feasibility to operation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sectors.map((sector, i) => (
            <div key={i} className="sector-card group bg-surface border border-accent/20 p-10 hover:border-secondary transition-colors duration-500 relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 left-0 w-full h-1 bg-secondary scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>
              
              <sector.icon className="text-4xl text-secondary mb-8" />
              
              <h3 className="font-heading font-bold text-2xl text-primary mb-4">{sector.title}</h3>
              
              <p className="text-body leading-relaxed mb-12 flex-grow">
                {sector.desc}
              </p>
              
              <Link href={sector.href} className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase group-hover:text-secondary transition-colors mt-auto">
                Explore <FaArrowRight />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
