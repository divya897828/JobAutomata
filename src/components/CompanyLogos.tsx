import teslaLogo from 'figma:asset/24245cd86e53f46dbf4ac2727ae57f8b702696c9.png';

const companies = [
  { name: "Google", domain: "google.com", color: "#4285F4" },
  { name: "Microsoft", domain: "microsoft.com", color: "#00A4EF" },
  { name: "Apple", domain: "apple.com", color: "#000000" },
  { name: "Amazon", domain: "amazon.com", color: "#FF9900" },
  { name: "Meta", domain: "meta.com", color: "#0081FB" },
  { name: "Netflix", domain: "netflix.com", color: "#E50914" },
  { name: "Tesla", domain: "tesla.com", customLogo: teslaLogo, color: "#E82127" },
  { name: "Uber", domain: "uber.com", color: "#000000" },
  { name: "Spotify", domain: "spotify.com", color: "#1DB954" },
  { name: "LinkedIn", domain: "linkedin.com", color: "#0A66C2" },
  { name: "Adobe", domain: "adobe.com", color: "#FF0000" },
  { name: "Salesforce", domain: "salesforce.com", color: "#00A1E0" },
  { name: "Oracle", domain: "oracle.com", color: "#F80000" },
  { name: "IBM", domain: "ibm.com", color: "#0530AD" },
  { name: "Intel", domain: "intel.com", color: "#0071C5" },
  { name: "Cisco", domain: "cisco.com", color: "#1BA0D7" },
  { name: "Dell", domain: "dell.com", color: "#007DB8" },
  { name: "HP", domain: "hp.com", color: "#0096D6" },
  { name: "Target", domain: "target.com", color: "#CC0000" },
  { name: "Walmart", domain: "walmart.com", color: "#0071CE" },
  { name: "Costco", domain: "costco.com", color: "#0066B2" },
  { name: "Starbucks", domain: "starbucks.com", color: "#00704A" },
  { name: "McDonald's", domain: "mcdonalds.com", color: "#FFC72C" },
  { name: "Nike", domain: "nike.com", color: "#000000" },
  { name: "CVS", domain: "cvs.com", color: "#CC0000" },
  { name: "FedEx", domain: "fedex.com", color: "#4D148C" },
  { name: "UPS", domain: "ups.com", color: "#351C15" },
  { name: "Notion", domain: "notion.so", color: "#000000" },
  { name: "TCS", domain: "tcs.com", color: "#0F62FE" },
  { name: "Deloitte", domain: "deloitte.com", color: "#86BC25" },
  { name: "Accenture", domain: "accenture.com", color: "#A100FF" },
  { name: "PwC", domain: "pwc.com", color: "#D93954" },
  { name: "SAP", domain: "sap.com", color: "#0FAAFF" },
  { name: "IQVIA", domain: "iqvia.com", color: "#7A1FA1" },
  { name: "Axon", domain: "axon.com", color: "#FFCC00" },
  { name: "Panda Restaurant Group", domain: "pandarg.com", color: "#DC1F26" },
  { name: "Dick's Sporting Goods", domain: "dickssportinggoods.com", color: "#005EB8" }
];

export function CompanyLogos() {
  return (
    <section className="py-20 bg-white">
      <div className="text-center mb-16 px-4">
        <h2 className="text-[#1A3D7C]">Our users have secured jobs at leading companies</h2>
      </div>
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="py-8">
          <div className="flex gap-16 animate-scroll-rtl items-center">
            {[...companies, ...companies, ...companies].map((company, i) => (
              <div key={i} className="flex-shrink-0 flex items-center gap-4">
                <img 
                  src={company.customLogo || `https://img.logo.dev/${company.domain}?token=pk_anonymous&size=64`}
                  alt={`${company.name} logo`}
                  className="h-12 w-12 object-contain flex-shrink-0"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback to Google's favicon service
                    const target = e.currentTarget;
                    if (!target.dataset.fallback) {
                      target.dataset.fallback = "1";
                      target.src = `https://www.google.com/s2/favicons?domain=${company.domain}&sz=128`;
                    } else {
                      target.style.display = 'none';
                    }
                  }}
                />
                <span 
                  className="text-2xl font-semibold whitespace-nowrap"
                  style={{ color: company.color }}
                >
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll-rtl { 0% { transform: translateX(0); } 100% { transform: translateX(-33.333%); } }
        .animate-scroll-rtl { animation: scroll-rtl 45s linear infinite; width: fit-content; }
      `}</style>
    </section>
  );
}