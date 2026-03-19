export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black pt-32 pb-24 px-6 text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-light uppercase tracking-widest mb-16">About Us</h1>
        
        <div className="space-y-16">
          <section>
            <h2 className="text-sm uppercase tracking-widest text-white/50 border-b border-white/10 pb-2 mb-6">Brand Story</h2>
            <p className="text-lg md:text-xl font-light leading-relaxed text-white/80">
              Dream Home started as an intimate curation of architectural masterpieces on Instagram, rapidly growing into a global community of interior design enthusiasts. We believe that your environment shapes your consciousness. Our platform exists to blur the lines between imagination and reality, offering state-of-the-art interactive tools to visualize spaces before they exist in the physical world.
            </p>
          </section>

          <section>
             <h2 className="text-sm uppercase tracking-widest text-white/50 border-b border-white/10 pb-2 mb-6">Mission</h2>
             <p className="text-lg md:text-xl font-light leading-relaxed text-white/80">
               To democratize premium interior design. We aim to equip everyone with the inspiration and tools needed to craft spaces that echo their deepest aesthetic desires. It's about turning 'what ifs' into digital realities.
             </p>
          </section>

          <section>
             <h2 className="text-sm uppercase tracking-widest text-white/50 border-b border-white/10 pb-2 mb-6">Vision</h2>
             <p className="text-lg md:text-xl font-light leading-relaxed text-white/80">
               We envision a future where designing a home is entirely immersive and fluid. Through the synthesis of WebGL, AI generation, and cinematic storytelling, Dream Home aims to be the definitive platform for architectural visualization.
             </p>
          </section>

          <div className="pt-8 border-t border-white/10 text-center">
            <a href="https://www.instagram.com/dream._home_designs/" target="_blank" rel="noopener noreferrer" className="inline-block border border-white/30 rounded-full px-8 py-4 text-xs font-medium uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
              Join our Instagram Community
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
