export default function Home() {
  const faqs = [
    {
      q: 'Is this truly HIPAA compliant?',
      a: 'Yes. All form submissions are end-to-end encrypted, access is logged in a full audit trail, and data is stored in HIPAA-eligible infrastructure.'
    },
    {
      q: 'Can I export submissions securely?',
      a: 'Absolutely. Exports are encrypted and access-controlled. Every download is recorded in the audit log with timestamp and user identity.'
    },
    {
      q: 'What happens if I cancel my subscription?',
      a: 'You retain read-only access to your encrypted data for 30 days. After that, data is securely deleted per HIPAA retention guidelines.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          HIPAA Compliant
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Build HIPAA-compliant forms<br />in minutes
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Drag-and-drop form builder with end-to-end encryption, audit trails, and secure submission handling — built for healthcare practices and medical startups.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Free Trial
        </a>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: '🔒', title: 'E2E Encryption', desc: 'Every field encrypted at rest and in transit.' },
          { icon: '📋', title: 'Audit Trails', desc: 'Immutable logs of every access and change.' },
          { icon: '🖱️', title: 'Drag & Drop', desc: 'Build forms visually — no code required.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-sm">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, transparent pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</div>
          <ul className="text-left space-y-2 mb-8">
            {[
              'Unlimited HIPAA-compliant forms',
              'End-to-end encrypted submissions',
              'Full audit trail & access logs',
              'Drag-and-drop form builder',
              'CSV & JSON secure exports',
              'Email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started — $19/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} HIPAA Form Builder. Built for healthcare compliance.
      </footer>
    </main>
  )
}
