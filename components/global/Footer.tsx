'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-black text-white/70 py-16 px-6 border-t border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2 space-y-6">
          <Link href="/" className="inline-block" data-cursor="hover">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/20">
              <Image 
                src="/assets/logo.jpg" 
                alt="Dream Home Logo" 
                fill 
                className="object-cover"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed">
            A house is not just walls. It is light. It is space. It is emotion. Explore interactive home design and cinematic architecture.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-medium uppercase tracking-widest text-sm">Navigation</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/explore" className="hover:text-white transition-colors" data-cursor="hover">Explore</Link></li>
            <li><Link href="/tools" className="hover:text-white transition-colors" data-cursor="hover">Tools</Link></li>

            <li><Link href="/about" className="hover:text-white transition-colors" data-cursor="hover">About</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-medium uppercase tracking-widest text-sm">Legal & Social</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contact" className="hover:text-white transition-colors" data-cursor="hover">Contact</Link></li>
            <li><Link href="/legal/privacy-policy" className="hover:text-white transition-colors" data-cursor="hover">Privacy Policy</Link></li>
            <li><Link href="/legal/terms" className="hover:text-white transition-colors" data-cursor="hover">Terms & Conditions</Link></li>
          </ul>
          <div className="pt-4 flex gap-4">
            <a href="https://www.instagram.com/dream._home_designs/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" data-cursor="hover">Instagram</a>
            <a href="https://pin.it/3dowmaGWm" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" data-cursor="hover">Pinterest</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/50">&copy; {new Date().getFullYear()} Dream Home. All rights reserved.</p>
        <p className="text-xs font-semibold text-white/50 text-center md:text-right uppercase tracking-wider">
          All designs and claims on this website are imaginary and for inspiration purposes only.
        </p>
      </div>
    </footer>
  )
}
