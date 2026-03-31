"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { FaHardHat, FaTools, FaChartLine } from "react-icons/fa";

const specializedServices = [
  {
    id: "epc",
    icon: FaHardHat,
    title: "EPC (Engineering, Procurement, Construction)",
    desc: "Turnkey delivery of utility-scale renewable energy assets. From initial geophysical surveys to final grid synchronization. We manage supply chain volatility and regulatory compliance natively.",
    capabilities: ["Front-End Engineering Design (FEED)", "Global Procurement", "High-Voltage Infrastructure", "Turnkey Construction Management"]
  },
  {
    id: "oandm",
    icon: FaTools,
    title: "Operations & Maintenance (O&M)",
    desc: "Maximizing asset yield and extending lifespan through predictive maintenance and real-time SCADA monitoring. Our O&M teams ensure your plant performs above guaranteed capacity factors.",
    capabilities: ["Predictive Maintenance Analytics", "Asset Optimization", "Drone & Thermography Inspections", "24/7 Remote Monitoring Center"]
  },
  {
    id: "consulting",
    icon: FaChartLine,
    title: "Strategic Consulting",
    desc: "Guiding institutional investors and government bodies through the complexities of energy transition. We provide technical due diligence, yield assessments, and LCOE optimization strategies.",
    capabilities: ["Technical Due Diligence", "LCOE Optimization", "Regulatory & Permitting Strategy", "Independent Engineering (IE)"]
  }
];

export default function ServicesPage() {
  const compRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".service-header", {
      y: 50,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out"
    });

    gsap.from(".service-block", {
      scrollTrigger: {
        trigger: ".services-container",
        start: "top 70%",
      },
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out"
    });
  }, { scope: compRef });

  return (
    <div ref={compRef} className="pt-32 pb-24 w-full bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="service-header max-w-3xl mb-24">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-7xl text-primary tracking-tighter mb-8">
            Our <span className="text-secondary">Expertise.</span>
          </h1>
          <p className="text-body text-xl leading-relaxed">
            SunGrid Energy delivers unparalleled technical proficiency across the entire value chain of industrial decarbonization projects.
          </p>
        </div>

        <div className="services-container space-y-12">
          {specializedServices.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="service-block bg-surface border border-accent/20 p-10 md:p-16 flex flex-col lg:flex-row gap-12 group hover:border-secondary transition-colors duration-500"
            >
              <div className="lg:w-1/3 flex flex-col items-center lg:items-start mb-10 lg:mb-0 text-center lg:text-left">
                <div className="w-16 h-16 bg-white flex items-center justify-center border border-accent/20 mb-8 group-hover:bg-secondary group-hover:border-secondary transition-colors duration-500">
                  <service.icon className="text-2xl text-primary group-hover:text-white transition-colors" />
                </div>
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-primary tracking-tight">{service.title}</h2>
              </div>

              <div className="lg:w-2/3 flex flex-col justify-center text-center lg:text-left">
                <p className="text-body text-lg leading-relaxed mb-10">
                  {service.desc}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.capabilities.map((cap, i) => (
                    <div key={i} className="flex items-center justify-center lg:justify-start gap-3">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                      <span className="text-primary font-medium">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center p-16 bg-primary text-white flex flex-col items-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">Ready to scale your renewable portfolio?</h2>
          <p className="text-accent max-w-2xl mb-10 text-lg">
            Consult with our engineering directors to structure your next utility-scale asset.
          </p>
          <Link href="/contact" className="px-10 py-4 bg-white text-primary font-bold tracking-widest uppercase text-sm hover:bg-secondary hover:text-white transition-colors">
            Engage Our Team
          </Link>
        </div>
      </div>
    </div>
  );
}
