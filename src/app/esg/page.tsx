import { FaChartLine, FaLeaf, FaHandsHelping, FaRecycle } from "react-icons/fa";
import Link from "next/link";

export default function ESGPage() {
  return (
    <div className="w-full bg-surface min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20 text-center max-w-4xl mx-auto">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-7xl text-primary tracking-tighter mb-6">
            Core <span className="text-secondary">Sustainability.</span>
          </h1>
          <p className="text-body text-xl leading-relaxed">
            Decarbonization isn't just a service; it is the fundamental purpose of SunGrid Energy. We measure our success in megawatt-hours and displaced carbon emissions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-32">
          {[
            {
              icon: FaLeaf,
              title: "Environmental Impact",
              desc: "Deploying GW-scale assets strictly aligned with the Paris Agreement. Biodiversity preservation plans are embedded into every EPC contract from day zero.",
            },
            {
              icon: FaHandsHelping,
              title: "Social Governance",
              desc: "Prioritizing local job creation, fair labor standards across the global supply chain, and community wealth building in project host regions.",
            },
            {
              icon: FaChartLine,
              title: "Corporate Ethics",
              desc: "Radical transparency. All our operations conform to ISO 37001 anti-bribery standards, and we publish audited ESG reports annually.",
            },
            {
              icon: FaRecycle,
              title: "Circular Economy",
              desc: "End-of-life solar panel recycling and wind turbine blade repurposing programs. We guarantee 95% material recovery across all decommissioned energy assets.",
            }
          ].map((item, i) => (
            <div key={i} className="bg-surface border border-accent/20 p-8 md:p-10 lg:p-14 group hover:border-secondary transition-colors duration-500 text-center lg:text-left">
              <div className="w-16 h-16 bg-white flex items-center justify-center border border-accent/20 mb-8 group-hover:bg-secondary transition-colors duration-500 mx-auto lg:mx-0">
                <item.icon className="text-2xl text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-primary mb-4 tracking-tight break-words hyphens-auto">{item.title}</h3>
              <p className="text-body leading-relaxed text-lg">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-primary text-white overflow-hidden relative group">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-8 relative z-10 flex flex-col justify-center">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl mb-6 min-w-0 break-words hyphens-auto">Net Zero Implementation</h2>
              <p className="text-accent/80 text-base md:text-lg leading-relaxed mb-8 pr-4">
                We don't just build energy assets; we architect complete decarbonization pathways. Our engineering teams integrate lifecycle carbon accounting directly into your customized utility-scale deployment strategy.
              </p>
              <Link href="/contact" className="w-fit px-6 sm:px-8 py-3 sm:py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-secondary hover:text-white transition-colors whitespace-nowrap text-center">
                Partner With Us
              </Link>
            </div>
            <div className="lg:w-1/2 min-h-[400px] lg:min-h-full relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] group-hover:scale-110"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop')" }}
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
