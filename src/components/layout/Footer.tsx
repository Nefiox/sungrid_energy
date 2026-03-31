import Link from "next/link";
import { FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="text-3xl font-heading font-extrabold tracking-tighter text-white inline-block mb-6">
              SunGrid <span className="text-secondary font-light">Energy</span>
            </Link>
            <p className="text-accent text-sm leading-relaxed mb-6">
              Engineering total decarbonization at an industrial scale. We build the infrastructure for a sustainable tomorrow.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="LinkedIn" className="text-accent hover:text-white transition-colors text-xl"><FaLinkedin /></a>
              <a href="#" aria-label="Twitter" className="text-accent hover:text-white transition-colors text-xl"><FaTwitter /></a>
              <a href="#" aria-label="YouTube" className="text-accent hover:text-white transition-colors text-xl"><FaYoutube /></a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 tracking-wide">Solutions</h4>
            <ul className="space-y-4">
              <li><Link href="/services#utility-scale" className="text-accent hover:text-white text-sm transition-colors">Utility-Scale Solar</Link></li>
              <li><Link href="/services#wind" className="text-accent hover:text-white text-sm transition-colors">Wind Energy</Link></li>
              <li><Link href="/services#bess" className="text-accent hover:text-white text-sm transition-colors">Energy Storage (BESS)</Link></li>
              <li><Link href="/services#epc" className="text-accent hover:text-white text-sm transition-colors">EPC & O&M</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 tracking-wide">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/projects" className="text-accent hover:text-white text-sm transition-colors">Global Case Studies</Link></li>
              <li><Link href="/esg" className="text-accent hover:text-white text-sm transition-colors">Sustainability (ESG)</Link></li>
              <li><Link href="/technology" className="text-accent hover:text-white text-sm transition-colors">Innovation & Tech</Link></li>
              <li><Link href="/investors" className="text-accent hover:text-white text-sm transition-colors">Investor Relations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 tracking-wide">Global Headquarters</h4>
            <address className="text-accent text-sm not-italic leading-relaxed mb-4">
              100 Innovation Way<br />
              Sustainable District<br />
              Dinant, Belgium 28001
            </address>
            <p className="text-accent text-sm">
              <a href="mailto:contact@sungrid.com" className="hover:text-white transition-colors">contact@sungrid.com</a>
            </p>
          </div>
        </div>

        <div className="border-t border-accent/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-accent/60 text-xs text-center md:text-left flex flex-col md:flex-row items-center gap-2">
            <span>© {new Date().getFullYear()} SunGrid Energy Corp. All rights reserved.</span>
            <span className="hidden md:block">|</span>
            <span>Designed by <a href="https://TuIdeaOnline.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-medium">TuIdeaOnline.com</a></span>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-accent/60 hover:text-white text-xs transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-accent/60 hover:text-white text-xs transition-colors">Terms of Service</Link>
            <Link href="/suppliers" className="text-accent/60 hover:text-white text-xs transition-colors">Supplier Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
