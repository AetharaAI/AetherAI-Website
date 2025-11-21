export default function HowWeBuild() {
  return (
    <section className="bg-[#0a0e27] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            I bend the conduit myself. That&apos;s the moat.
          </h2>
          <p className="text-xl text-slate-400">
            20¢ on the dollar CapEx advantage. Zero spreadsheet assumptions.
          </p>
        </div>

        {/* Photo Placeholder */}
        <div className="mb-16">
          <div className="aspect-video bg-slate-800 border-2 border-dashed border-slate-600 flex items-center justify-center rounded-sm">
            <p className="text-slate-500 font-mono text-sm">
              [PHOTO: Cory bending 4&quot; rigid conduit]
            </p>
          </div>
        </div>

        {/* Four Steps - Horizontal Timeline on Desktop, Vertical on Mobile */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {/* Step 1 */}
          <div className="relative">
            <div className="mb-4">
              <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center text-white font-black text-xl">
                1
              </div>
            </div>
            <h3 className="text-xl font-black text-white mb-2">
              Buy Repo&apos;d Farmland
            </h3>
            <p className="text-slate-300 mb-2">
              Near Duke/AEP substations
            </p>
            <p className="text-teal-500 font-bold">
              $100-150k/acre
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative">
            <div className="mb-4">
              <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center text-white font-black text-xl">
                2
              </div>
            </div>
            <h3 className="text-xl font-black text-white mb-2">
              Secure 100 MW Letter
            </h3>
            <p className="text-slate-300 mb-2">
              Land reappraises instantly
            </p>
            <p className="text-teal-500 font-bold">
              $1-2M/acre
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative">
            <div className="mb-4">
              <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center text-white font-black text-xl">
                3
              </div>
            </div>
            <h3 className="text-xl font-black text-white mb-2">
              Refinance at 80% LTV
            </h3>
            <p className="text-slate-300 mb-2">
              Bank covers 80% on new appraisal
            </p>
            <p className="text-teal-500 font-bold">
              Minimal cash deployed
            </p>
          </div>

          {/* Step 4 */}
          <div className="relative">
            <div className="mb-4">
              <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-black text-xl">
                4
              </div>
            </div>
            <h3 className="text-xl font-black text-white mb-2">
              Personal Installation
            </h3>
            <p className="text-slate-300 mb-2">
              I pull the wire myself
            </p>
            <p className="text-orange-500 font-bold">
              $1.94M all-in
            </p>
          </div>
        </div>

        {/* Comparison Box */}
        <div className="bg-[#1e293b] border-2 border-teal-500 rounded-sm p-8">
          <div className="grid md:grid-cols-3 gap-8 items-center mb-8">
            <div className="text-center">
              <p className="text-slate-400 mb-2">Our Cost</p>
              <p className="text-4xl font-black text-teal-500">$1.94M</p>
            </div>
            <div className="text-center">
              <p className="text-6xl font-black text-orange-500">80% SAVINGS</p>
            </div>
            <div className="text-center">
              <p className="text-slate-400 mb-2">Industry Standard</p>
              <p className="text-4xl font-black text-slate-500">$8-12M</p>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-6">
            <p className="text-xl text-slate-300 italic text-center">
              &ldquo;I know exactly what 750 kcmil copper costs. This isn&apos;t spreadsheet CapEx.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
