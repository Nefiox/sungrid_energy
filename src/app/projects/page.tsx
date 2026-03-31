"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { FaMapMarkerAlt, FaBolt, FaLeaf, FaTimes, FaCheckCircle, FaIndustry, FaRegClock } from "react-icons/fa";

type Project = {
  id: string;
  title: string;
  category: string;
  capacity: string;
  location: string;
  co2: string;
  img: string;
  caseStudy: {
    client: string;
    duration: string;
    challenge: string;
    solution: string;
    outcomes: string[];
  }
};

const projects: Project[] = [
  {
    id: "horizon-solar",
    title: "Horizon 1 Solar Park",
    category: "solar",
    capacity: "450 MW",
    location: "Atacama Desert, Chile",
    co2: "300k Tons/Yr",
    img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=800&auto=format&fit=crop",
    caseStudy: {
      client: "Nordic Metals Consortium",
      duration: "18 Months",
      challenge: "Deploying a massive asset in one of the most arid environments on Earth. Extreme temperatures and heavy dust accumulation threatened string efficiency and inverter lifespan.",
      solution: "Engineered single-axis tracking systems integrated with autonomous dry-cleaning roaming robots. Deployed ruggedized central inverters in climate-controlled substations.",
      outcomes: [
        "Achieved a record 35.2% capacity factor in Year 1.",
        "Zero water footprint for O&M cleaning operations.",
        "Powers 100% of nearby copper extraction operations.",
      ]
    }
  },
  {
    id: "north-sea-wind",
    title: "Vanguard Offshore Phase II",
    category: "wind",
    capacity: "1.2 GW",
    location: "North Sea, UK",
    co2: "800k Tons/Yr",
    img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800&auto=format&fit=crop",
    caseStudy: {
      client: "UK National Grid & IPP Partners",
      duration: "36 Months",
      challenge: "Deep-water installation requiring massive monopile foundations in highly turbulent marine conditions, complicated by strict offshore ecological regulatory windows.",
      solution: "Utilized next-generation dynamically positioned heavy-lift vessels. Implemented bubble curtain technology during piling to mitigate acoustic impact on marine mammals.",
      outcomes: [
        "120 ultra-large turbines installed ahead of schedule.",
        "Levelized Cost of Energy (LCOE) reduced by 14% vs Phase I.",
        "Supplying baseload power to 1.5 million coastal homes.",
      ]
    }
  },
  {
    id: "desert-storage",
    title: "BESS Apex Alpha",
    category: "bess",
    capacity: "850 MWh",
    location: "Nevada, USA",
    co2: "Peak Load Shaving",
    img: "https://images.unsplash.com/photo-1558054665-fbe00cd7d920?q=80&w=800&auto=format&fit=crop",
    caseStudy: {
      client: "Western Independent System Operator",
      duration: "12 Months",
      challenge: "Severe grid congestion and \"duck curve\" issues causing systemic risk of rolling blackouts during extreme summer heatwaves. Needed ultra-fast frequency response.",
      solution: "Deployed a decentralized lithium-iron-phosphate (LFP) matrix with high C-rate discharging. Integrated our proprietary SCADA for automated sub-second market bidding.",
      outcomes: [
        "Prevents 45+ critical grid frequency deviations annually.",
        "Achieves 98% round-trip efficiency.",
        "Stores excess mid-day solar for 6pm-9pm peak discharge.",
      ]
    }
  },
  {
    id: "alpine-hydro",
    title: "Iberian Solar Nexus",
    category: "solar",
    capacity: "220 MW",
    location: "Andalusia, Spain",
    co2: "150k Tons/Yr",
    img: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=800&auto=format&fit=crop",
    caseStudy: {
      client: "European Infrastructure Fund III",
      duration: "14 Months",
      challenge: "Agrivoltaic integration. The facility had to co-exist with a large-scale traditional olive plantation, requiring specialized spacing, height clearances, and modified albedos.",
      solution: "Designed custom elevated mounting structures spaced for heavy agricultural machinery. Used bifacial modules to benefit from the sun reflection off the dry agricultural soil.",
      outcomes: [
        "Crop yields maintained at 95% of historical averages.",
        "Micro-climate created by panel shading reduced soil evaporation.",
        "Generated an IRR of 11.4% for institutional investors.",
      ]
    }
  }
];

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
              <div
                className="w-full h-72 shrink-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${project.img}')` }}
              >
              </div>
              <div className="p-8 relative z-10 bg-white flex flex-col flex-grow">
                <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4">
                  <h3 className="font-heading font-bold text-2xl text-primary">{project.title}</h3>
                  <span className="px-3 py-1 bg-surface text-secondary text-xs font-bold tracking-widest uppercase border border-accent/20 shrink-0">
                    {project.category}
                  </span>
                </div>

                <div className="mt-auto w-full">
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex flex-col gap-1">
                      <span className="text-accent text-xs uppercase tracking-widest font-semibold flex items-center gap-1"><FaBolt /> Capacity</span>
                      <span className="text-primary font-bold text-lg">{project.capacity}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-accent text-xs uppercase tracking-widest font-semibold flex items-center gap-1"><FaLeaf /> Impact</span>
                      <span className="text-primary font-bold text-lg">{project.co2}</span>
                    </div>
                    <div className="flex flex-col gap-1 col-span-2 mt-2">
                      <span className="text-accent text-xs uppercase tracking-widest font-semibold flex items-center gap-1"><FaMapMarkerAlt /> Location</span>
                      <span className="text-body font-medium">{project.location}</span>
                    </div>
                  </div>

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
            <div
              className="w-full h-64 md:h-80 bg-cover bg-center relative"
              style={{ backgroundImage: `url('${selectedProject.img}')` }}
            >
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
