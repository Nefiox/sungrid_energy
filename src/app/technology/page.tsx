"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { FaLaptopCode, FaServer, FaRobot, FaProjectDiagram } from "react-icons/fa";

const technologies = [
  {
    icon: FaLaptopCode,
    title: "Digital Twin Infrastructure",
    desc: "We build high-fidelity digital replicas of all our utility-scale assets. This allows for risk-free simulation, precision engineering during the EPC phase, and life-cycle forecasting before breaking ground."
  },
  {
    icon: FaServer,
    title: "Advanced SCADA & Telemetry",
    desc: "Proprietary data aggregation systems that process millions of data points per second. Our control rooms monitor irradiance, wind shear, and grid frequency in real-time, allowing micro-second yield optimization."
  },
  {
    icon: FaRobot,
    title: "Predictive AI Maintenance",
    desc: "Machine learning algorithms analyze historic wear patterns of tracker motors, turbine gearboxes, and BESS inverters to predict failures weeks before they happen. Minimizing downtime to zero."
  },
  {
    icon: FaProjectDiagram,
    title: "Grid Dispatch Algorithms",
    desc: "Our automated market-bidding and dispatch algorithms calculate the optimal times to charge, hold, or discharge Battery Energy Storage Systems (BESS) based on spot prices and grid demand curves."
  }
];

export default function TechnologyPage() {
  const compRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".tech-header", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power4.out"
    });

    gsap.from(".tech-card", {
      scrollTrigger: {
        trigger: ".tech-grid",
        start: "top 75%",
      },
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: "power3.out"
    });

    gsap.from(".drone-section", {
      scrollTrigger: {
        trigger: ".drone-section",
        start: "top 80%",
      },
      scale: 0.95,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out"
    });
  }, { scope: compRef });

  return (
    <div ref={compRef} className="w-full bg-background min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="tech-header mb-20 text-center max-w-4xl mx-auto">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-7xl text-primary tracking-tighter mb-6">
            Driven by <span className="text-secondary">Data.</span>
          </h1>
          <p className="text-body text-xl leading-relaxed">
            At SunGrid Energy, hardware is only half the equation. We deploy an ecosystem of proprietary software, AI models, and real-time telemetry to extract maximum efficiency from every photon and gust of wind.
          </p>
        </div>

        {/* Core Technology Grid */}
        <div className="tech-grid grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {technologies.map((tech, i) => (
            <div key={i} className="tech-card bg-surface border border-accent/20 p-8 md:p-10 lg:p-14 group hover:border-secondary transition-colors duration-500 text-center lg:text-left">
              <div className="w-16 h-16 bg-white flex items-center justify-center border border-accent/20 mb-8 mx-auto lg:mx-0 group-hover:bg-secondary transition-colors duration-500">
                <tech.icon className="text-2xl text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-primary mb-4 tracking-tight break-words hyphens-auto">
                {tech.title}
              </h3>
              <p className="text-body leading-relaxed text-lg">
                {tech.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Specialized Section: Drone Operations */}
        <div className="drone-section w-full bg-primary text-white overflow-hidden relative group">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 md:p-20 relative z-10">
              <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">Field Operations</span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl mb-6">Aerial Thermography</h2>
              <p className="text-accent text-lg leading-relaxed mb-8">
                We utilize autonomous UAV fleets equipped with radiometric thermal sensors to inspect GW-scale solar parks in days rather than months. Computer vision identifies micro-cracks, string unbalances, and hot spots automatically.
              </p>
              <ul className="space-y-4">
                {["Millimeter precision anomaly detection", "Automated flight paths via GIS GPS", "Zero personnel risk operations", "Immediate integration into O&M ticketing"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2"></div>
                    <span className="text-accent">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 min-h-[400px] lg:min-h-full relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] group-hover:scale-110"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579820010410-c10411aaaa88?q=80&w=1200&auto=format&fit=crop')" }}
              >
                <div className="absolute inset-0 bg-primary/40 lg:bg-gradient-to-r lg:from-primary lg:to-transparent"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
