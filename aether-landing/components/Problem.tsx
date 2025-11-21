export default function Problem() {
  return (
    <section className="bg-[#0a0e27] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            June 30, 2026: The Day Foreign GPUs Become Illegal
          </h2>
          <p className="text-xl text-slate-400">
            For federal contractors, unverified sovereignty = contract death
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1: The Mandate */}
          <div className="bg-[#1e293b] border-t-4 border-teal-500 p-6 rounded-sm hover:scale-105 transition-transform">
            <div className="mb-4">
              <svg className="w-12 h-12 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-white mb-3">
              CMMC 2.0 Level 2 Mandatory
            </h3>
            <p className="text-slate-300 mb-4">
              All federal contractors must prove data sovereignty
            </p>
            <p className="text-teal-500 font-bold text-lg">
              $43B in AI contracts at stake
            </p>
          </div>

          {/* Card 2: The Penalty */}
          <div className="bg-[#1e293b] border-t-4 border-orange-500 p-6 rounded-sm hover:scale-105 transition-transform">
            <div className="mb-4">
              <svg className="w-12 h-12 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 00-.894.553L7.382 6H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V8a1 1 0 100-2h-3.382l-1.724-3.447A1 1 0 0010 2zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-white mb-3">
              $2.3M Average Fine
            </h3>
            <p className="text-slate-300 mb-4">
              Per sovereignty violation
            </p>
            <p className="text-orange-500 font-bold text-lg">
              Contract termination + reputation damage
            </p>
          </div>

          {/* Card 3: The Gap */}
          <div className="bg-[#1e293b] border-t-4 border-orange-500 p-6 rounded-sm hover:scale-105 transition-transform">
            <div className="mb-4">
              <svg className="w-12 h-12 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-white mb-3">
              No Provider Offers Proof
            </h3>
            <p className="text-slate-300 mb-4">
              AWS GovCloud = &ldquo;trust us&rdquo;
            </p>
            <p className="text-orange-500 font-bold text-lg">
              You need: Cryptographic proof
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
