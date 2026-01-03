import React from 'react';

const TailwindTest = () => {
  return (
    <>
      <div className="neural-bg"></div>
      <div className="grid-overlay"></div>

      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="max-w-4xl w-full space-y-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black text-white mb-4 uppercase tracking-tight">
              Viper <span className="text-viper-emerald">Tailwind</span> Test
            </h1>
            <p className="text-slate-400 text-lg">
              Verifying Tailwind CSS integration with custom Viper theme
            </p>
          </div>

          {/* Color Palette */}
          <div className="viper-card rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Color Palette</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-viper-emerald rounded-xl p-6 text-center">
                <div className="text-black font-bold text-lg mb-2">Viper Emerald</div>
                <div className="text-black/70 text-sm">#10b981</div>
              </div>
              <div className="bg-viper-rose rounded-xl p-6 text-center">
                <div className="text-white font-bold text-lg mb-2">Viper Rose</div>
                <div className="text-white/70 text-sm">#f43f5e</div>
              </div>
              <div className="bg-viper-gold rounded-xl p-6 text-center">
                <div className="text-black font-bold text-lg mb-2">Viper Gold</div>
                <div className="text-black/70 text-sm">#fbbf24</div>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="viper-card rounded-2xl p-6">
              <div className="w-12 h-12 bg-viper-emerald rounded-xl mb-4 flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-black"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Utility Classes</h3>
              <p className="text-slate-400 text-sm">
                Tailwind utilities working perfectly with responsive breakpoints
              </p>
            </div>

            <div className="viper-card rounded-2xl p-6">
              <div className="w-12 h-12 bg-viper-rose rounded-xl mb-4 flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-white"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Custom Styles</h3>
              <p className="text-slate-400 text-sm">
                Viper card hover effects and custom CSS classes integrated
              </p>
            </div>

            <div className="viper-card rounded-2xl p-6">
              <div className="w-12 h-12 bg-viper-gold rounded-xl mb-4 flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-black"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Neural Background</h3>
              <p className="text-slate-400 text-sm">
                Radial gradient background with animated grid overlay
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="viper-card rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Button Variants</h2>
            <div className="flex flex-wrap gap-4">
              <button className="bg-viper-emerald text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg">
                Primary Button
              </button>
              <button className="bg-[#0a0a0a] border border-[#171717] text-slate-400 px-8 py-3 rounded-xl font-bold hover:text-viper-emerald hover:border-viper-emerald transition-all">
                Secondary Button
              </button>
              <button className="bg-viper-rose text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg">
                Danger Button
              </button>
              <button className="bg-viper-gold text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg">
                Warning Button
              </button>
            </div>
          </div>

          {/* Text Effects */}
          <div className="viper-card rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Text Glow Effects</h2>
            <div className="space-y-4">
              <div className="text-4xl font-black text-viper-emerald text-glow-emerald">
                Emerald Glow Effect
              </div>
              <div className="text-4xl font-black text-viper-rose text-glow-rose">
                Rose Glow Effect
              </div>
            </div>
          </div>

          {/* Input Field */}
          <div className="viper-card rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Form Elements</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Enter your name..."
                className="w-full bg-black border border-[#171717] rounded-xl px-4 py-3 text-viper-emerald placeholder-slate-600 outline-none focus:border-viper-emerald transition-all"
              />
              <textarea
                placeholder="Enter your message..."
                rows="4"
                className="w-full bg-black border border-[#171717] rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none focus:border-viper-emerald transition-all resize-none"
              />
            </div>
          </div>

          {/* Status */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-viper-emerald/10 border border-viper-emerald/30 rounded-full px-6 py-3">
              <div className="w-2 h-2 bg-viper-emerald rounded-full animate-pulse"></div>
              <span className="text-viper-emerald font-bold text-sm uppercase tracking-wider">
                Tailwind CSS Integration Successful
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TailwindTest;
