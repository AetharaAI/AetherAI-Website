export default function Solution() {
  return (
    <section className="bg-[#0f172a] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            This is what actual sovereignty looks like
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column: Mini Trust Bar Demo */}
          <div>
            <div className="bg-slate-800 border-2 border-teal-500 rounded-sm p-6">
              <h3 className="text-sm font-semibold text-slate-400 tracking-wider mb-6">
                LIVE SOVEREIGNTY VERIFICATION
              </h3>

              <div className="space-y-4">
                <div className="bg-slate-900 border-l-4 border-teal-500 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-teal-500 rounded-full" />
                    <span className="text-teal-500 font-bold text-sm">CONUS-Only</span>
                  </div>
                  <p className="text-slate-400 text-xs">Indiana, USA</p>
                </div>

                <div className="bg-slate-900 border-l-4 border-teal-500 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-teal-500 rounded-full" />
                    <span className="text-teal-500 font-bold text-sm">E2EE</span>
                  </div>
                  <p className="text-slate-400 text-xs">Active</p>
                </div>

                <div className="bg-slate-900 border-l-4 border-teal-500 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-teal-500 rounded-full" />
                    <span className="text-teal-500 font-bold text-sm">CMMC L2</span>
                  </div>
                  <p className="text-slate-400 text-xs">Compliant</p>
                </div>

                <div className="bg-slate-900 border-l-4 border-orange-500 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
                    <span className="text-orange-500 font-bold text-sm">Verified</span>
                  </div>
                  <p className="text-slate-400 text-xs">Live</p>
                </div>
              </div>

              <p className="text-slate-400 text-sm mt-6">
                Live sovereignty verification runs on every request
              </p>
            </div>
          </div>

          {/* Right Column: Four Pillars */}
          <div className="space-y-6">
            {/* Pillar 1 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center">
                <span className="text-white font-black text-lg">01</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white mb-2">
                  100% American Owned
                </h3>
                <p className="text-slate-300">
                  Midwest facilities. U.S. citizens only. No foreign investment.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center">
                <span className="text-white font-black text-lg">02</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white mb-2">
                  Cryptographic Proof
                </h3>
                <p className="text-slate-300">
                  Not a badge. Real-time verification. Full audit trail.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center">
                <span className="text-white font-black text-lg">03</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white mb-2">
                  Zero Vendor Lock-In
                </h3>
                <p className="text-slate-300">
                  Self-hosted models. Bring your own weights. No API dependencies.
                </p>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                <span className="text-white font-black text-lg">04</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white mb-2">
                  Infrastructure Advantage
                </h3>
                <p className="text-slate-300">
                  AMD-powered. 100 MW capacity. 20¢ on dollar CapEx.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
