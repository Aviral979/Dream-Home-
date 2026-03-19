export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black pt-32 pb-24 px-6 text-white text-center md:text-left">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-light uppercase tracking-widest mb-12">Terms & Conditions</h1>
        
        <div className="space-y-8 text-white/70 font-light leading-relaxed">
          <section>
            <h2 className="text-white text-lg font-medium mb-4 uppercase tracking-widest">1. Usage Rights</h2>
            <p>
              The images, 3D models, and architecture designs featured on this platform are generated for demonstration and inspiration. Some images may be sourced from open platforms for aesthetic mockups.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-4 uppercase tracking-widest">2. Disclaimer</h2>
            <p className="text-white font-bold uppercase tracking-widest text-sm py-4">
              All designs and claims on this website are imaginary and for inspiration purposes only.
            </p>
            <p>
              We do not offer actual architectural services, construction, or real estate sales. This is a purely conceptual digital product.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-4 uppercase tracking-widest">3. Modifications to Service</h2>
            <p>
              We reserve the right to modify or discontinue, temporarily or permanently, any feature of this site without prior notice.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
