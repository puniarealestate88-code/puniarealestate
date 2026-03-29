import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: PuniaRealEstate,
})

function PuniaRealEstate() {
  const whatsappMsg = encodeURIComponent(
    'Hello, I am interested in a property inquiry. Please help me.'
  )

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: '#0f766e' }}
            >
              P
            </div>
            <div>
              <div className="font-bold text-gray-900 leading-tight">Punia Real Estate</div>
              <div className="text-xs text-gray-500">Badhra, Haryana</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            <a href="#home" className="hover:text-teal-700 transition-colors">Home</a>
            <a href="#services" className="hover:text-teal-700 transition-colors">Services</a>
            <a href="#about" className="hover:text-teal-700 transition-colors">About</a>
            <a href="#contact" className="hover:text-teal-700 transition-colors">Contact</a>
            <a
              href={`https://wa.me/919812536296?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg text-white text-sm font-semibold transition-colors"
              style={{ backgroundColor: '#0f766e' }}
            >
              Direct Inquiry
            </a>
          </nav>
          {/* Mobile menu icon placeholder */}
          <a
            href={`https://wa.me/919812536296?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden px-3 py-2 rounded-lg text-white text-xs font-semibold"
            style={{ backgroundColor: '#0f766e' }}
          >
            Inquiry
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 50%, #f0fdf4 100%)' }}>
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span
              className="inline-block px-4 py-1.5 rounded-full text-white text-sm font-semibold mb-6"
              style={{ backgroundColor: '#0f766e' }}
            >
              Trusted Property Dealer in Badhra
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Contact Direct for<br />
              <span style={{ color: '#0f766e' }}>Property Inquiry</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto lg:mx-0">
              We help buyers, sellers, and investors with plots, houses, land, and commercial
              properties in Badhra and nearby areas. Get direct assistance — no middlemen,
              no hidden fees.
            </p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="tel:9812536296"
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#0f766e' }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
                </svg>
                Call Now
              </a>
              <a
                href={`https://wa.me/919812536296?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#25D366' }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Inquiry
              </a>
              <a
                href="mailto:Puniarealestae88@gmail.com"
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#2563eb' }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                Email Inquiry
              </a>
            </div>
          </div>
          {/* Hero Contact Card */}
          <div className="w-full lg:w-80 bg-white rounded-2xl shadow-xl p-6 border border-teal-100">
            <h3 className="font-bold text-gray-900 text-lg mb-4" style={{ color: '#0f766e' }}>Direct Contact Options</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-teal-50 rounded-xl">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: '#0f766e' }}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Phone</div>
                  <a href="tel:9812536296" className="font-semibold text-gray-900 hover:text-teal-700">+91 98125 36296</a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: '#25D366' }}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500">WhatsApp</div>
                  <a href={`https://wa.me/919812536296?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-gray-900 hover:text-green-600">+91 98125 36296</a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: '#2563eb' }}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Email</div>
                  <a href="mailto:Puniarealestae88@gmail.com" className="font-semibold text-gray-900 hover:text-blue-600 text-sm">Puniarealestae88@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0 bg-gray-500">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Location</div>
                  <div className="font-semibold text-gray-900 text-sm">Badhra, Haryana 127308</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Services</h2>
            <p className="text-gray-500">Everything you need for property transactions in Badhra</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '🏠',
                title: 'Buy Property',
                desc: 'Looking to buy a plot, house, land, or commercial space in Badhra? We connect you directly with verified properties at the best prices.',
                color: '#0f766e',
                bg: '#f0fdfa',
              },
              {
                icon: '💰',
                title: 'Sell Property',
                desc: 'Want to sell your property quickly at the right price? We bring genuine buyers and handle the entire process from valuation to deal closure.',
                color: '#25D366',
                bg: '#f0fdf4',
              },
              {
                icon: '📈',
                title: 'Investment Help',
                desc: 'Interested in real estate investment in Badhra and nearby areas? Get expert guidance on high-growth plots and land parcels.',
                color: '#2563eb',
                bg: '#eff6ff',
              },
            ].map((s) => (
              <div key={s.title} className="rounded-2xl p-6 border" style={{ backgroundColor: s.bg, borderColor: `${s.color}22` }}>
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4" style={{ backgroundColor: '#f8fafc' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">About Us</h2>
            <p className="text-gray-500">Your local real estate partner in Badhra</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-teal-100">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#0f766e' }}>About Punia Real Estate</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Punia Real Estate is a trusted property dealer based in Badhra, Haryana. We specialize
                in helping buyers, sellers, and investors navigate the local real estate market with
                transparency and integrity.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Whether you're looking for residential plots, agricultural land, houses, or commercial
                properties, we provide personalized guidance and direct access to verified deals in
                Badhra and surrounding areas.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our commitment is to make property transactions simple, fair, and hassle-free for
                every client we serve.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-teal-100">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#0f766e' }}>Business Details</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <div className="font-semibold text-gray-900">Phone</div>
                    <a href="tel:9812536296" className="text-teal-700 hover:underline">+91 98125 36296</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✉️</span>
                  <div>
                    <div className="font-semibold text-gray-900">Email</div>
                    <a href="mailto:Puniarealestae88@gmail.com" className="text-blue-600 hover:underline break-all">Puniarealestae88@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <div className="font-semibold text-gray-900">Location</div>
                    <div className="text-gray-600">Badhra, Haryana — PIN 127308</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💬</span>
                  <div>
                    <div className="font-semibold text-gray-900">WhatsApp</div>
                    <a href={`https://wa.me/919812536296?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">+91 98125 36296</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details Section */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Contact Details</h2>
            <p className="text-gray-500">Reach us through any of the channels below</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: '📞',
                label: 'Phone',
                value: '+91 98125 36296',
                href: 'tel:9812536296',
                color: '#0f766e',
                bg: '#f0fdfa',
              },
              {
                icon: '✉️',
                label: 'Email',
                value: 'Puniarealestae88@gmail.com',
                href: 'mailto:Puniarealestae88@gmail.com',
                color: '#2563eb',
                bg: '#eff6ff',
              },
              {
                icon: '💬',
                label: 'WhatsApp',
                value: '+91 98125 36296',
                href: `https://wa.me/919812536296?text=${whatsappMsg}`,
                color: '#25D366',
                bg: '#f0fdf4',
                external: true,
              },
              {
                icon: '📍',
                label: 'Location',
                value: 'Badhra, Haryana 127308',
                href: null,
                color: '#6b7280',
                bg: '#f9fafb',
              },
            ].map((c) => (
              <div key={c.label} className="rounded-2xl p-5 text-center border" style={{ backgroundColor: c.bg }}>
                <div className="text-3xl mb-2">{c.icon}</div>
                <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">{c.label}</div>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="font-semibold text-sm hover:underline break-all"
                    style={{ color: c.color }}
                  >
                    {c.value}
                  </a>
                ) : (
                  <div className="font-semibold text-sm text-gray-700">{c.value}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Inquiry Section */}
      <section className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Direct Inquiry</h2>
            <p className="text-gray-500">Choose your preferred way to get in touch</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-teal-100">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4" style={{ backgroundColor: '#0f766e' }}>
                📞
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Direct</h3>
              <p className="text-gray-500 text-sm mb-5">Talk to us directly for instant property assistance</p>
              <div className="font-semibold text-gray-900 mb-4">+91 98125 36296</div>
              <a
                href="tel:9812536296"
                className="block w-full py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#0f766e' }}
              >
                Call Now
              </a>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-green-100">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4" style={{ backgroundColor: '#25D366' }}>
                💬
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">WhatsApp Direct</h3>
              <p className="text-gray-500 text-sm mb-5">Send a WhatsApp message and get a quick response</p>
              <div className="font-semibold text-gray-900 mb-4">+91 98125 36296</div>
              <a
                href={`https://wa.me/919812536296?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#25D366' }}
              >
                WhatsApp Now
              </a>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-blue-100">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4" style={{ backgroundColor: '#2563eb' }}>
                ✉️
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email Direct</h3>
              <p className="text-gray-500 text-sm mb-5">Send your inquiry by email and we'll respond promptly</p>
              <div className="font-semibold text-gray-900 text-sm mb-4">Puniarealestae88@gmail.com</div>
              <a
                href="mailto:Puniarealestae88@gmail.com"
                className="block w-full py-3 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#2563eb' }}
              >
                Email Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#0f766e' }} className="text-white py-10 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold mb-2">Punia Real Estate</div>
          <div className="text-teal-200 text-sm mb-6">Trusted Property Dealer in Badhra, Haryana</div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-teal-100 mb-6">
            <a href="tel:9812536296" className="hover:text-white transition-colors">📞 +91 98125 36296</a>
            <a href="mailto:Puniarealestae88@gmail.com" className="hover:text-white transition-colors">✉️ Puniarealestae88@gmail.com</a>
            <span>📍 Badhra, Haryana — PIN 127308</span>
          </div>
          <div className="border-t border-teal-600 pt-6 text-teal-200 text-xs">
            © {new Date().getFullYear()} Punia Real Estate. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
