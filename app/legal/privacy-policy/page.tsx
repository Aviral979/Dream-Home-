export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-black pt-32 pb-24 px-6 text-white text-center md:text-left">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-light uppercase tracking-widest mb-12">Privacy Policy</h1>
        
        <div className="space-y-8 text-white/70 font-light leading-relaxed">
          <section>
            <h2 className="text-white text-lg font-medium mb-4 uppercase tracking-widest">1. No Data Collection</h2>
            <p>
              We prioritize your privacy above all else. This website does not collect, process, or transmit any personal data from you.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-4 uppercase tracking-widest">2. No Cookie Tracking</h2>
            <p>
              We do not use tracking cookies or third-party analytics that observe your behavior. Any state saved (like your 3D customization preferences) is strictly stored locally on your device for the duration of your session.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-medium mb-4 uppercase tracking-widest">3. No Personal Storage</h2>
            <p>
              Your generated AI rooms, layouts, and contact form inputs are processed locally or discarded immediately. We have no databases storing personal user profiles.
            </p>
          </section>

          <section className="pt-12 mt-12 border-t border-white/10">
            <p className="font-semibold text-white uppercase tracking-wider text-xs">
              All designs and claims on this website are imaginary and for inspiration purposes only.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
