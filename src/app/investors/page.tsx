import { FaFilePdf, FaChartLine, FaRegCalendarAlt, FaBullhorn, FaDownload, FaChevronRight } from "react-icons/fa";
import Link from "next/link";

export default function InvestorsPage() {
  return (
    <div className="w-full bg-background min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-7xl text-primary tracking-tighter mb-6">
            Investor <span className="text-secondary">Relations.</span>
          </h1>
          <p className="text-body text-xl max-w-3xl leading-relaxed">
            Delivering long-term shareholder value through disciplined capital allocation, strategic execution, and leadership in the global energy transition.
          </p>
        </div>

        {/* Financial Highlights */}
        <div className="mb-20">
          <h2 className="font-heading font-bold text-2xl text-primary mb-8 tracking-wide border-b border-accent/30 pb-4">
            FY2025 Financial Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Revenue (FY25)", value: "$4.8B", trend: "+14% YoY" },
              { label: "Adjusted EBITDA", value: "$1.1B", trend: "+18% YoY" },
              { label: "Development Backlog", value: "12.5 GW", trend: "+2.1 GW" },
              { label: "Operating Capacity", value: "6.8 GW", trend: "Global Portfolio" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-surface p-8 border border-accent/20 group hover:border-secondary transition-colors">
                <p className="text-accent text-xs font-bold uppercase tracking-widest mb-4">{stat.label}</p>
                <p className="font-heading font-extrabold text-4xl text-primary mb-2">{stat.value}</p>
                <div className="flex items-center gap-2 text-secondary text-sm font-semibold">
                  <FaChartLine />
                  <span>{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 mb-20">
          
          {/* Latest Disclosures */}
          <div className="lg:col-span-2">
            <h2 className="font-heading font-bold text-2xl text-primary mb-8 tracking-wide border-b border-accent/30 pb-4">
              Latest Disclosures
            </h2>
            <div className="space-y-4">
              {[
                { title: "Q4 & FY2025 Earnings Presentation", date: "FEB 15, 2026", type: "PDF" },
                { title: "2025 Annual Report & Financials", date: "FEB 15, 2026", type: "PDF" },
                { title: "Strategic Roadmap 2030 (Investor Day)", date: "NOV 10, 2025", type: "PDF" },
                { title: "Green Bond Issuance Framework", date: "SEP 05, 2025", type: "PDF" }
              ].map((doc, idx) => (
                <a 
                  key={idx} 
                  href="#"
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white border border-accent/20 hover:border-secondary hover:shadow-sm transition-all group"
                >
                  <div className="mb-4 sm:mb-0">
                    <p className="text-xs text-accent font-bold tracking-widest uppercase mb-1">{doc.date}</p>
                    <h3 className="font-heading font-bold text-lg text-primary group-hover:text-secondary transition-colors">{doc.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-secondary">
                    <span className="text-xs font-bold tracking-widest hidden sm:block">DOWNLOAD</span>
                    <div className="w-10 h-10 bg-surface flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors border border-accent/20">
                      <FaDownload />
                    </div>
                  </div>
                </a>
              ))}
            </div>
            
            <div className="mt-6 text-right">
              <Link href="#" className="inline-flex items-center gap-2 text-primary text-sm font-bold tracking-widest uppercase hover:text-secondary transition-colors underline-offset-4 hover:underline">
                View Financial Archive <FaChevronRight className="text-xs" />
              </Link>
            </div>
          </div>

          {/* Events & IR Contacts */}
          <div className="space-y-12">
            <div>
              <h2 className="font-heading font-bold text-2xl text-primary mb-8 tracking-wide border-b border-accent/30 pb-4">
                Upcoming Events
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-surface border border-accent/20 flex items-center justify-center text-secondary shrink-0">
                    <FaRegCalendarAlt className="text-xl" />
                  </div>
                  <div>
                    <p className="text-xs text-accent font-bold tracking-widest uppercase mb-1">MAY 12, 2026</p>
                    <p className="font-medium text-primary text-lg leading-tight mb-2">Q1 2026 Earnings Call</p>
                    <a href="#" className="text-sm text-secondary font-bold tracking-wide hover:underline">Add to Calendar</a>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-surface border border-accent/20 flex items-center justify-center text-secondary shrink-0">
                    <FaBullhorn className="text-xl" />
                  </div>
                  <div>
                    <p className="text-xs text-accent font-bold tracking-widest uppercase mb-1">JUN 08, 2026</p>
                    <p className="font-medium text-primary text-lg leading-tight mb-2">Institutional Investor Summit - London</p>
                    <a href="#" className="text-sm text-secondary font-bold tracking-wide hover:underline">Register Webcast</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary text-white p-8">
              <h3 className="font-heading font-bold text-xl mb-4">Contact IR</h3>
              <p className="text-accent text-sm leading-relaxed mb-6">
                For institutional inquiries, analyst relations, and shareholder resources, please reach out to our IR department.
              </p>
              <Link href="/contact" className="inline-block w-full py-4 bg-white text-primary text-center font-bold uppercase tracking-widest text-sm hover:bg-secondary hover:text-white transition-colors">
                Contact Department
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
