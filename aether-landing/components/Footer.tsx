export default function Footer() {
  return (
    <footer className="bg-[#0f172a]">
      {/* ITAR Notice */}
      <div className="bg-orange-500 px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-slate-900 font-bold text-sm flex items-center gap-2">
            <span className="text-xl">⚠️</span>
            ITAR Notice: This technology may be subject to export controls. Contact us for compliance information.
          </p>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Column 1: Company */}
            <div>
              <h3 className="text-2xl font-black text-white mb-2">
                AetherAI
              </h3>
              <p className="text-teal-500 font-bold mb-4">
                Sovereign American Compute
              </p>
              <p className="text-slate-400 mb-1">
                AetherPro Technologies LLC
              </p>
              <p className="text-slate-400">
                Indiana, USA
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-white font-black mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#about" className="hover:text-teal-500 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#infrastructure" className="hover:text-teal-500 transition-colors">
                    Infrastructure
                  </a>
                </li>
                <li>
                  <a href="#compliance" className="hover:text-teal-500 transition-colors">
                    Compliance
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-teal-500 transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-teal-500 transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#investor-relations" className="hover:text-teal-500 transition-colors">
                    Investor Relations
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div>
              <h4 className="text-white font-black mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#privacy" className="hover:text-teal-500 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#terms" className="hover:text-teal-500 transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#itar" className="hover:text-teal-500 transition-colors">
                    ITAR Compliance Notice
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-slate-500 text-sm">
                © 2025 AetherPro Technologies LLC. All rights reserved.
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                <a href="#linkedin" className="text-slate-500 hover:text-teal-500 transition-colors" aria-label="LinkedIn">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="#twitter" className="text-slate-500 hover:text-teal-500 transition-colors" aria-label="Twitter/X">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
