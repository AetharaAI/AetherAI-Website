export default function Founder() {
  return (
    <section className="bg-[#0f172a] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Left: Photo Section (2 columns) */}
          <div className="md:col-span-2">
            <div className="aspect-[4/3] bg-slate-800 border-4 border-teal-500 flex items-center justify-center rounded-sm">
              <p className="text-slate-500 font-mono text-sm px-4 text-center">
                [PHOTO: Cory in work gear at construction site]
              </p>
            </div>
          </div>

          {/* Right: Content Section (3 columns) */}
          <div className="md:col-span-3">
            <p className="text-teal-500 text-sm font-bold tracking-wider mb-4">
              FOUNDER STORY
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
              Licensed Electrician. Not a PowerPoint.
            </h2>

            <div className="space-y-4 mb-8 text-slate-300 text-lg">
              <p>
                15+ years as licensed master electrician. Every data center I&apos;ve wired, I knew the margins were wrong.
              </p>
              <p>
                April 2024: Discovered the sovereign compute gap. Defense contractors had no verifiable CONUS option.
              </p>
              <p>
                Built what America needs. Hyperscale at 20¢ on the dollar because I turn the screws myself.
              </p>
            </div>

            {/* Credentials Box */}
            <div className="bg-[#1e293b] border-l-4 border-orange-500 p-6 rounded-sm mb-8">
              <h3 className="text-white font-black text-xl mb-4">Credentials</h3>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  Licensed Master Electrician
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  750 kcmil copper experience
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  First principles infrastructure thinker
                </li>
              </ul>
            </div>

            {/* Pull Quote */}
            <div className="border-l-4 border-teal-500 pl-6">
              <p className="text-2xl text-slate-300 italic mb-4">
                &ldquo;CoreWeave raised $12B on rented GPUs. I&apos;m building America&apos;s sovereign compute layer on owned iron at 10× lower CapEx.&rdquo;
              </p>
              <p className="text-slate-500 font-bold">
                — Cory Gibson, Founder
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
