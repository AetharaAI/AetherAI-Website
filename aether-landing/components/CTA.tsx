export default function CTA() {
  return (
    <section className="bg-[#0a0e27] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#1e293b] border-2 border-teal-500 rounded-sm p-12">
          <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-12">
            America Needs Sovereign Compute. Now.
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: For Enterprises */}
            <div className="text-center p-6 bg-[#0f172a] rounded-sm">
              <h3 className="text-2xl font-black text-white mb-3">
                Request Access
              </h3>
              <p className="text-slate-400 mb-6">
                Get CMMC-compliant compute in 30 days
              </p>
              <button className="w-full px-8 py-4 bg-teal-500 hover:bg-teal-600 text-slate-900 font-black text-lg rounded-sm transition-all transform hover:scale-105 shadow-lg shadow-teal-500/50">
                Request Access →
              </button>
              <p className="text-slate-500 text-sm mt-4">
                24-hour response SLA
              </p>
            </div>

            {/* Right: For Investors */}
            <div className="text-center p-6 bg-[#0f172a] rounded-sm">
              <h3 className="text-2xl font-black text-white mb-3">
                Investor Materials
              </h3>
              <p className="text-slate-400 mb-6">
                View pitch deck + executive summary
              </p>
              <button className="w-full px-8 py-4 bg-transparent border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-slate-900 font-bold text-lg rounded-sm transition-all transform hover:scale-105">
                View Materials →
              </button>
              <p className="text-slate-500 text-sm mt-4">
                Confidential - accredited investors only
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
