"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  const compRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 } });

    tl.from(".hero-text-mask span", {
      y: "110%",
      stagger: 0.1,
      opacity: 0,
      skewY: 2,
    })
      .from(".hero-description", {
        y: 30,
        opacity: 0,
        duration: 1.2
      }, "-=1")
      .from(".hero-cta", {
        y: 20,
        opacity: 0,
        duration: 1
      }, "-=0.8");
  }, { scope: compRef });

  return (
    <section ref={compRef} className="relative w-full flex flex-col justify-center overflow-hidden bg-surface pt-36 pb-20 md:pt-44 md:pb-24 lg:pt-48 lg:pb-20 xl:pt-56 xl:pb-32 xl:min-h-[85vh]">
      {/* Background Image with elegant overlay to enforce Light Mode contrast */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1548611716-107779d724bf?q=80&w=2000&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-start justify-center">

        <div className="mb-8 flex flex-col gap-1 font-heading font-extrabold text-[11vw] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tighter text-primary leading-none">
          <div className="overflow-hidden hero-text-mask pb-2 pt-4 -mt-4">
            <span className="inline-block">Engineering</span>
          </div>
          <div className="overflow-hidden hero-text-mask pb-2 pt-4 -mt-4">
            <span className="inline-block">Total</span>
          </div>
          <div className="overflow-hidden hero-text-mask pb-2 pt-4 -mt-4 text-secondary">
            <span className="inline-block">Decarbonization</span>
          </div>
        </div>

        <p className="hero-description text-body text-lg md:text-xl lg:text-2xl max-w-2xl mb-12 font-medium leading-relaxed tracking-tight">
          We build the infrastructure for a sustainable tomorrow. Delivering utility-scale EPC and renewable energy solutions for global investors and governments.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
          <Link href="/projects" className="group flex items-center justify-center gap-4 px-10 py-5 bg-primary text-white text-sm tracking-widest font-bold uppercase hover:bg-secondary transition-all duration-300 w-full sm:w-auto">
            View Portfolio
            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/services" className="flex items-center justify-center px-10 py-5 border border-primary/20 text-primary bg-white/50 backdrop-blur-sm text-sm tracking-widest font-bold uppercase hover:bg-white hover:border-primary transition-all duration-300 w-full sm:w-auto">
            Our Expertise
          </Link>
        </div>

      </div>
    </section>
  );
}
