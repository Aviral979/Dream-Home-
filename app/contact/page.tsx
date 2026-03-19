'use client'

import { Mail, Instagram, ArrowUpRight } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black pt-32 pb-24 px-6 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div>
          <h1 className="text-5xl md:text-7xl font-light uppercase tracking-widest mb-8">Let's Talk</h1>
          <p className="text-white/60 font-light max-w-md leading-relaxed mb-12">
            Interested in collaboration, or just want to say hi? Reach out to us through email or our social media platforms.
          </p>

          <div className="space-y-8">
            <a href="mailto:aviralkumar9793@gmail.com" className="group block" data-cursor="hover">
              <span className="text-xs uppercase tracking-widest text-white/40 block mb-1">Email</span>
              <span className="text-xl md:text-2xl font-light flex items-center gap-2 group-hover:text-white/80 transition-colors">
                aviralkumar9793@gmail.com <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </a>

            <a href="https://www.instagram.com/dream._home_designs/" target="_blank" rel="noopener noreferrer" className="group block" data-cursor="hover">
              <span className="text-xs uppercase tracking-widest text-white/40 block mb-1">Instagram</span>
              <span className="text-xl md:text-2xl font-light flex items-center gap-2 group-hover:text-white/80 transition-colors">
                @dream._home_designs <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </a>

            <a href="https://pin.it/3dowmaGWm" target="_blank" rel="noopener noreferrer" className="group block" data-cursor="hover">
              <span className="text-xs uppercase tracking-widest text-white/40 block mb-1">Pinterest</span>
              <span className="text-xl md:text-2xl font-light flex items-center gap-2 group-hover:text-white/80 transition-colors">
                Dream Home Inspiration <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </a>
          </div>
        </div>

        {/* Email Form UI */}
        <div className="bg-zinc-950 p-8 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-light tracking-widest uppercase mb-8">Send a Message</h2>
          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div>
              <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Name</label>
              <input type="text" className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="John Doe" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Email</label>
              <input type="email" className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="john@example.com" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Message</label>
              <textarea rows={5} className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20" placeholder="Hello..."></textarea>
            </div>
            <button className="w-full bg-white text-black font-medium uppercase tracking-widest text-sm py-4 rounded-lg hover:bg-white/90 transition-colors" data-cursor="hover">
              Submit Form
            </button>
            <p className="text-xs text-white/30 text-center mt-4">Form UI only (no backend connected)</p>
          </form>
        </div>

      </div>
    </div>
  )
}
