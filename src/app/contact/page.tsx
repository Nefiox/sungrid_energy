"use client";

import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe } from "react-icons/fa";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    organization: "",
    email: "",
    details: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.organization.trim()) newErrors.organization = "Organization is required";
    if (!formData.email.trim()) {
      newErrors.email = "Corporate email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.details.trim()) newErrors.details = "Project details are required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        organization: "",
        email: "",
        details: ""
      });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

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
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">First Name</label>
                  <input 
                    type="text" 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full bg-white border p-4 text-body focus:outline-none transition-colors ${errors.firstName ? 'border-red-500 focus:border-red-500' : 'border-accent/30 focus:border-secondary'}`} 
                    placeholder="John" 
                  />
                  {errors.firstName && <span className="text-red-500 text-xs mt-2 block font-bold tracking-wide">{errors.firstName}</span>}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full bg-white border p-4 text-body focus:outline-none transition-colors ${errors.lastName ? 'border-red-500 focus:border-red-500' : 'border-accent/30 focus:border-secondary'}`} 
                    placeholder="Doe" 
                  />
                  {errors.lastName && <span className="text-red-500 text-xs mt-2 block font-bold tracking-wide">{errors.lastName}</span>}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">Organization</label>
                <input 
                  type="text" 
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  className={`w-full bg-white border p-4 text-body focus:outline-none transition-colors ${errors.organization ? 'border-red-500 focus:border-red-500' : 'border-accent/30 focus:border-secondary'}`} 
                  placeholder="Company / Institution" 
                />
                {errors.organization && <span className="text-red-500 text-xs mt-2 block font-bold tracking-wide">{errors.organization}</span>}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">Corporate Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-white border p-4 text-body focus:outline-none transition-colors ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-accent/30 focus:border-secondary'}`} 
                  placeholder="name@company.com" 
                />
                {errors.email && <span className="text-red-500 text-xs mt-2 block font-bold tracking-wide">{errors.email}</span>}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-primary font-bold mb-2">Project Details</label>
                <textarea 
                  rows={5} 
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  className={`w-full bg-white border p-4 text-body focus:outline-none transition-colors resize-none ${errors.details ? 'border-red-500 focus:border-red-500' : 'border-accent/30 focus:border-secondary'}`} 
                  placeholder="Provide capacity, location, and timeline details..." 
                />
                {errors.details && <span className="text-red-500 text-xs mt-2 block font-bold tracking-wide">{errors.details}</span>}
              </div>

              <button 
                type="submit" 
                className={`w-full py-5 text-white font-bold tracking-widest uppercase text-sm transition-colors mt-4 ${isSubmitted ? 'bg-secondary' : 'bg-primary hover:bg-secondary'}`}
              >
                {isSubmitted ? "Request Received Successfully" : "Submit Request"}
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
                Dinant, Belgium 28001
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
