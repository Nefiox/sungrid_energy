"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { FaMapMarkerAlt, FaBolt, FaLeaf, FaTimes, FaCheckCircle, FaIndustry, FaRegClock } from "react-icons/fa";

import Image from "next/image";
import { projects, type Project } from "@/config/data";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const compRef = useRef<HTMLDivElement>(null);

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  // Locking body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [selectedProject]);

  useGSAP(() => {
    gsap.from(".gallery-title", {
      y: 40, opacity: 0, duration: 1, ease: "power4.out"
    });
  }, { scope: compRef });

  return (
    <div ref={compRef} className="pt-32 pb-24 w-full bg-surface min-h-screen relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h1 className="gallery-title font-heading font-extrabold text-4xl sm:text-5xl md:text-7xl text-primary tracking-tighter mb-6">
            Global <span className="text-secondary">Portfolio.</span>
          </h1>
          <p className="text-body text-xl max-w-3xl leading-relaxed">
            Delivering 6.8 GW of critical renewable infrastructure across 18 countries. Proof of execution at the highest industrial standards.
          </p>
        </div>

        <div className="flex gap-4 mb-12 border-b border-accent/30 pb-4 overflow-x-auto scrollbar-hide">
          {["all", "solar", "wind", "bess"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 text-sm font-bold tracking-widest uppercase transition-colors whitespace-nowrap ${filter === f ? "text-secondary border-b-2 border-secondary" : "text-body hover:text-primary"
                }`}
            >
              {f === "all" ? "All Projects" : f === "bess" ? "Energy Storage" : `${f} Energy`}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group bg-white border border-accent/20 overflow-hidden hover:border-secondary transition-all duration-300 flex flex-col h-full">
              <div className="w-full h-72 shrink-0 relative transition-transform duration-700 group-hover:scale-105">
                <Image 
                  src={project.img} 
                  alt={`Photograph of ${project.title}`} 
                  fill 
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 relative z-10 bg-white flex flex-col flex-grow">
                
                <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4 min-h-[4rem] sm:min-h-[5rem] lg:min-h-[4rem]">
                  <h3 className="font-heading font-bold text-2xl text-primary line-clamp-2">{project.title}</h3>
                  <span className="px-3 py-1 bg-surface text-secondary text-xs font-bold tracking-widest uppercase border border-accent/20 shrink-0">
                    {project.category}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8 flex-grow">
                  <div className="flex flex-col gap-1">
                    <span className="text-accent text-xs uppercase tracking-widest font-semibold flex items-center gap-1"><FaBolt /> Capacity</span>
                    <span className="text-primary font-bold text-lg leading-tight min-h-[2.5rem] md:min-h-[3.5rem]">{project.capacity}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-accent text-xs uppercase tracking-widest font-semibold flex items-center gap-1"><FaLeaf /> Impact</span>
                    <span className="text-primary font-bold text-lg leading-tight min-h-[2.5rem] md:min-h-[3.5rem]">{project.co2}</span>
                  </div>
                  <div className="flex flex-col gap-1 col-span-2 mt-auto">
                    <span className="text-accent text-xs uppercase tracking-widest font-semibold flex items-center gap-1"><FaMapMarkerAlt /> Location</span>
                    <span className="text-body font-medium">{project.location}</span>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="hover:cursor-pointer text-primary text-sm font-bold tracking-widest uppercase group-hover:text-secondary transition-colors underline-offset-4 hover:underline self-start"
                  >
                    View Case Study
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Corporate Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 animate-in fade-in duration-300">
          <div
            className="absolute inset-0 bg-primary/70 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          ></div>

          <div className="relative bg-white w-full max-w-5xl max-h-[85vh] md:max-h-[90vh] overflow-y-auto border border-accent/30 shadow-2xl animate-in slide-in-from-bottom-8 duration-500 scrollbar-hide">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 w-10 h-10 bg-surface flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-colors z-20 border border-accent/20"
            >
              <FaTimes className="text-xl" />
            </button>

            {/* Modal Header Cover */}
            <div className="w-full h-64 md:h-80 relative">
              <Image 
                src={selectedProject.img} 
                alt={`Header cover for ${selectedProject.title}`} 
                fill 
                className="object-cover" 
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full text-white">
                <span className="px-3 py-1 bg-secondary/80 text-white text-xs font-bold tracking-widest uppercase border border-white/20 mb-4 inline-block">
                  {selectedProject.category} Case Study
                </span>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight">{selectedProject.title}</h2>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8 md:p-12 font-sans text-body">

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 border-b border-accent/20 pb-12">
                <div>
                  <span className="text-accent text-xs uppercase tracking-widest font-bold block mb-2"><FaIndustry className="inline mr-2" />Client</span>
                  <span className="text-primary font-bold">{selectedProject.caseStudy.client}</span>
                </div>
                <div>
                  <span className="text-accent text-xs uppercase tracking-widest font-bold block mb-2"><FaBolt className="inline mr-2" />Scale</span>
                  <span className="text-primary font-bold">{selectedProject.capacity}</span>
                </div>
                <div>
                  <span className="text-accent text-xs uppercase tracking-widest font-bold block mb-2"><FaMapMarkerAlt className="inline mr-2" />Region</span>
                  <span className="text-primary font-bold">{selectedProject.location}</span>
                </div>
                <div>
                  <span className="text-accent text-xs uppercase tracking-widest font-bold block mb-2"><FaRegClock className="inline mr-2" />Timeline</span>
                  <span className="text-primary font-bold">{selectedProject.caseStudy.duration}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                <div>
                  <h3 className="font-heading font-bold text-2xl text-primary mb-4">The Challenge</h3>
                  <p className="text-lg leading-relaxed text-body">{selectedProject.caseStudy.challenge}</p>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-2xl text-primary mb-4">Engineering Solution</h3>
                  <p className="text-lg leading-relaxed text-body">{selectedProject.caseStudy.solution}</p>
                </div>
              </div>

              <div className="bg-surface p-8 border border-accent/20">
                <h3 className="font-heading font-bold text-xl text-primary mb-6">Execution Outcomes</h3>
                <div className="space-y-4">
                  {selectedProject.caseStudy.outcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <FaCheckCircle className="text-secondary text-xl mt-1 shrink-0" />
                      <p className="text-primary font-medium text-lg">{outcome}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex justify-center">
                <button onClick={() => setSelectedProject(null)} className="px-8 py-3 bg-primary text-white font-bold tracking-widest uppercase text-sm hover:bg-secondary transition-colors">
                  Close Study
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
