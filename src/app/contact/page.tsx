import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="w-full bg-background min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-7xl text-primary tracking-tighter mb-6">
            Engage with <span className="text-secondary">Engineering.</span>
          </h1>
          <p className="text-body text-xl max-w-3xl leading-relaxed">
            Our teams are ready to structure, design, and execute your next utility-scale renewable asset. Let's discuss your decarbonization objectives.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="bg-surface p-10 md:p-14 border border-accent/20">
            <h2 className="font-heading font-bold text-3xl text-primary mb-8">Project Inquiry</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">First Name</label>
                  <input type="text" className="w-full bg-white border border-accent/30 p-4 text-body focus:outline-none focus:border-secondary transition-colors" placeholder="John" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">Last Name</label>
                  <input type="text" className="w-full bg-white border border-accent/30 p-4 text-body focus:outline-none focus:border-secondary transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">Organization</label>
                <input type="text" className="w-full bg-white border border-accent/30 p-4 text-body focus:outline-none focus:border-secondary transition-colors" placeholder="Company / Institution" />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">Corporate Email</label>
                <input type="email" className="w-full bg-white border border-accent/30 p-4 text-body focus:outline-none focus:border-secondary transition-colors" placeholder="name@company.com" />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">Project Details</label>
                <textarea rows={5} className="w-full bg-white border border-accent/30 p-4 text-body focus:outline-none focus:border-secondary transition-colors resize-none" placeholder="Provide capacity, location, and timeline details..." />
              </div>
              
              <button type="button" className="w-full py-5 bg-primary text-white font-bold tracking-widest uppercase text-sm hover:bg-secondary transition-colors mt-4">
                Submit Request
              </button>
            </form>
          </div>

          <div className="space-y-12 flex flex-col justify-center bg-surface p-10 md:p-14 border border-accent/20">
            <div>
              <h3 className="font-heading font-bold text-2xl text-primary mb-6 flex items-center gap-3">
                <FaGlobe className="text-secondary" /> Global Headquarters
              </h3>
              <p className="text-body leading-relaxed mb-6 font-medium">
                100 Innovation Way, Sustainable District<br />
                Madrid, Spain 28001
              </p>
              <div className="space-y-4">
                <a href="#" className="flex items-center gap-3 text-primary font-bold hover:text-secondary transition-colors tracking-wide">
                  <FaPhone className="text-secondary" /> +34 91 123 4567
                </a>
                <a href="mailto:contact@sungrid.com" className="flex items-center gap-3 text-primary font-bold hover:text-secondary transition-colors tracking-wide">
                  <FaEnvelope className="text-secondary" /> contact@sungrid.com
                </a>
              </div>
            </div>

            <div className="h-px w-full bg-accent/30"></div>

            <div>
              <h3 className="font-heading font-bold text-2xl text-primary mb-8 flex items-center gap-3">
                <FaMapMarkerAlt className="text-secondary" /> Regional Hubs
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-primary mb-2 uppercase tracking-wide text-sm">North America</h4>
                  <p className="text-body text-sm leading-relaxed">
                    1200 Energy Ave, Suite 400<br />
                    Houston, TX 77002, USA
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-2 uppercase tracking-wide text-sm">Latin America</h4>
                  <p className="text-body text-sm leading-relaxed">
                    Av. Apoquindo 4001<br />
                    Santiago, Chile
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-2 uppercase tracking-wide text-sm">Asia Pacific</h4>
                  <p className="text-body text-sm leading-relaxed">
                    Marina Bay Financial Centre<br />
                    Singapore 018981
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
