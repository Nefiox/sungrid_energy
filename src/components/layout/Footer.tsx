import Link from "next/link";
import { FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import { siteConfig } from "@/config/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-24 pb-12" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="text-3xl font-heading font-extrabold tracking-tighter text-white inline-block mb-6">
              {siteConfig.name.split(" ")[0]} <span className="text-secondary font-light">{siteConfig.name.split(" ")[1]}</span>
            </Link>
            <p className="text-accent text-sm leading-relaxed mb-6">
              {siteConfig.description}
            </p>
            <div className="flex gap-4">
              <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-accent hover:text-white transition-colors text-xl"><FaLinkedin aria-hidden="true" /></a>
              <a href={siteConfig.links.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter Profile" className="text-accent hover:text-white transition-colors text-xl"><FaTwitter aria-hidden="true" /></a>
              <a href={siteConfig.links.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube Channel" className="text-accent hover:text-white transition-colors text-xl"><FaYoutube aria-hidden="true" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 tracking-wide" id="footer-solutions-heading">Solutions</h4>
            <ul className="space-y-4" aria-labelledby="footer-solutions-heading">
              {siteConfig.footerLinks.solutions.map((link) => (
                <li key={link.name}><Link href={link.href} className="text-accent hover:text-white text-sm transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 tracking-wide" id="footer-company-heading">Company</h4>
            <ul className="space-y-4" aria-labelledby="footer-company-heading">
              {siteConfig.footerLinks.company.map((link) => (
                <li key={link.name}><Link href={link.href} className="text-accent hover:text-white text-sm transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 tracking-wide">Global Headquarters</h4>
            <address className="text-accent text-sm not-italic leading-relaxed mb-4 block">
              {siteConfig.contact.hq.address}<br />
              {siteConfig.contact.hq.city}<br />
              {siteConfig.contact.hq.country}
            </address>
            <p className="text-accent text-sm">
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white transition-colors">{siteConfig.contact.email}</a>
            </p>
          </div>
        </div>

        <div className="border-t border-accent/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-accent/60 text-xs text-center md:text-left flex flex-col md:flex-row items-center gap-2">
            <span>© {new Date().getFullYear()} {siteConfig.name} Corp. All rights reserved.</span>
            <span className="hidden md:block">|</span>
            <span>Designed by <a href="https://TuIdeaOnline.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-medium">TuIdeaOnline.com</a></span>
          </div>
          <nav className="flex gap-6" aria-label="Legal navigation">
            {siteConfig.footerLinks.legal.map((link) => (
              <Link key={link.name} href={link.href} className="text-accent/60 hover:text-white text-xs transition-colors">{link.name}</Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
