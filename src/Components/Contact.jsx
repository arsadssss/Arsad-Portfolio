import React, { useState } from 'react';
import Reveal from './Reveal';

const iconCls = 'h-5 w-5 sm:h-6 sm:w-6';
const contactLinks = [
  {
    label: 'Email — arsad@rehanza.in',
    href: 'mailto:arsad@rehanza.in',
    icon: (
      <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
    ),
  },
  {
    label: 'Phone — +91 8292718573',
    href: 'tel:+918292718573',
    icon: (
      <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.2 3.5h3.4l1.7 4.6-2.1 1.6a12.6 12.6 0 0 0 5.9 5.9l1.6-2.1 4.6 1.7v3.4a2.2 2.2 0 0 1-2.4 2.1A17.6 17.6 0 0 1 3.1 5.9 2.2 2.2 0 0 1 5.2 3.5Z" /></svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/md-arsad-ansari-296682130',
    external: true,
    icon: (
      <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8.1h4.56V23H.22V8.1Zm7.44 0h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.23h-4.55v-7.3c0-1.74-.03-3.98-2.43-3.98-2.43 0-2.8 1.9-2.8 3.86V23H7.66V8.1Z" /></svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/arsadssss',
    external: true,
    icon: (
      <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.3 9.39 7.86 10.91.58.1.79-.25.79-.55v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.28.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/im_4r5h',
    external: true,
    icon: (
      <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" /></svg>
    ),
  },
  {
    label: 'Sitamarhi, Bihar, India',
    href: 'https://maps.google.com/?q=Sitamarhi,+Bihar,+India',
    external: true,
    icon: (
      <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21.5S4.5 15.6 4.5 9.8a7.5 7.5 0 0 1 15 0c0 5.8-7.5 11.7-7.5 11.7Z" /><circle cx="12" cy="9.8" r="2.8" /></svg>
    ),
  },
];

const Contact = () => {
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('');
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !email || !message) { setError('Please fill in your name, email and message.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); return; }
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      if (json.success) { setStatus('Thanks! Your message has been sent — I will get back to you soon.'); form.reset(); }
      else { setError('Sorry, the message could not be sent. Please email me directly at arsad@rehanza.in.'); }
    } catch {
      setError('Sorry, the message could not be sent. Please email me directly at arsad@rehanza.in.');
    }
  };

  const inputCls = 'w-full rounded-xl border border-purple-100 bg-purple-50/60 px-4 py-3 text-sm text-[#10132C] outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-purple-200 placeholder:text-[#667085]';
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <section id="contact" className="pt-16 sm:pt-20 pb-16 scroll-mt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#E0F2FE] via-[#DBEAFE] to-[#EDE9FE] px-6 sm:px-10 py-10 sm:py-12 text-[#10132C] shadow-[0_24px_60px_-20px_rgba(59,130,246,0.45)]">
            {/* Decorative wave vector illustration — layered soft blue/lavender waves */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
              <defs>
                <pattern id="contact-dots" width="26" height="26" patternUnits="userSpaceOnUse">
                  <circle cx="3" cy="3" r="3" fill="#2563EB" opacity="0.14" />
                </pattern>
              </defs>
              {/* top waves */}
              <path d="M0 0 H1200 V70 C 980 140, 820 20, 600 80 C 380 140, 180 30, 0 95 Z" fill="#93C5FD" opacity="0.35" />
              <path d="M0 0 H1200 V40 C 1000 105, 840 0, 620 52 C 400 104, 190 8, 0 60 Z" fill="#A78BFA" opacity="0.20" />
              {/* bottom layered waves */}
              <path d="M0 720 V600 C 200 530, 380 650, 600 590 C 820 530, 1010 640, 1200 575 V720 Z" fill="#93C5FD" opacity="0.38" />
              <path d="M0 720 V645 C 220 580, 400 685, 620 632 C 840 580, 1020 675, 1200 620 V720 Z" fill="#60A5FA" opacity="0.28" />
              <path d="M0 720 V682 C 240 628, 430 712, 650 668 C 870 624, 1040 700, 1200 658 V720 Z" fill="#A78BFA" opacity="0.22" />
              <circle cx="1090" cy="150" r="110" fill="#ffffff" opacity="0.35" />
              <circle cx="80" cy="470" r="90" fill="#ffffff" opacity="0.30" />
              <rect x="920" y="210" width="240" height="140" fill="url(#contact-dots)" />
              <rect x="40" y="180" width="200" height="120" fill="url(#contact-dots)" opacity="0.7" />
              {/* dashed flight path + paper plane */}
              <path d="M110 520 C 330 440, 540 550, 780 450 S 1020 300, 1095 240" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeDasharray="2 10" strokeLinecap="round" opacity="0.30" />
              <g transform="translate(1072 208) rotate(18)" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" opacity="0.45">
                <path d="M2 26 L58 2 L34 58 L26 36 Z" fill="#ffffff" fillOpacity="0.35" />
                <path d="M26 36 L58 2" />
              </g>
              {/* chat bubbles */}
              <g fill="#ffffff" opacity="0.55">
                <rect x="70" y="110" width="104" height="60" rx="17" />
                <path d="M98 170 L98 192 L124 170 Z" />
              </g>
              <g fill="#7C3AED" opacity="0.35">
                <circle cx="100" cy="140" r="6" />
                <circle cx="124" cy="140" r="6" />
                <circle cx="148" cy="140" r="6" />
              </g>
              {/* envelope outline */}
              <g transform="translate(60 555) rotate(-8)" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinejoin="round" opacity="0.30">
                <rect x="0" y="0" width="112" height="76" rx="12" fill="#ffffff" fillOpacity="0.30" />
                <path d="M4 8 L56 46 L108 8" />
              </g>
              <g stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" opacity="0.30">
                <path d="M640 120 v22 M629 131 h22" />
                <path d="M1130 420 v18 M1121 429 h18" />
              </g>
            </svg>
            <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#10132C]">Let&rsquo;s Build Something Together.</h2>
            <p className="text-[#475569] mt-2 max-w-xl">Have a project, business idea or collaboration in mind? Let&rsquo;s connect.</p>
            <div className="mt-8">
              <form onSubmit={handleSubmit} className="bg-white rounded-[20px] p-5 sm:p-6 text-[#10132C] shadow-[0_18px_44px_-18px_rgba(37,99,235,0.35)] ring-1 ring-blue-100" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input type="text" name="name" placeholder="Name" required aria-label="Name" className={inputCls} />
                  <input type="email" name="email" placeholder="Email" required aria-label="Email" className={inputCls} />
                </div>
                <input type="text" name="subject" placeholder="Subject" aria-label="Subject" className={`${inputCls} mt-3`} />
                <textarea name="message" placeholder="Message" rows="4" required aria-label="Message" className={`${inputCls} mt-3`} />
                <input type="hidden" name="access_key" value="6f6e772d-decd-42c6-a23b-35a9450a7291" />
                <input type="hidden" name="from_name" value="Arsad Portfolio Contact" />
                {error && <p role="alert" className="text-sm text-red-600 mt-3">{error}</p>}
                {status && <p role="status" className="text-sm text-emerald-700 mt-3">{status}</p>}
                <button type="submit" className="grad-purple mt-4 w-full sm:w-auto text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-purple-300 hover:opacity-95 transition focus:outline-none focus:ring-2 focus:ring-purple-400">
                  Send Message →
                </button>
              </form>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
                {contactLinks.map((item) => (
                  <a key={item.label} href={item.href} aria-label={item.label} title={item.label}
                    {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="flex h-12 w-12 sm:h-[52px] sm:w-[52px] items-center justify-center rounded-full border border-purple-100 bg-white text-[#7C3AED] shadow-[0_10px_24px_-10px_rgba(124,58,237,0.45)] transition duration-300 hover:-translate-y-1 hover:bg-[#7C3AED] hover:text-white hover:shadow-[0_16px_32px_-10px_rgba(124,58,237,0.6)] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:ring-offset-2 focus:ring-offset-[#DBEAFE]">
                    {item.icon}
                  </a>
                ))}
              </div>
              <a href="https://techgadgetwire.com/Resume/Arsad-Ansari.pdf" target="_blank" rel="noreferrer"
                className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-6 py-3.5 font-bold text-white shadow-[0_18px_36px_-12px_rgba(124,58,237,0.65)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-12px_rgba(124,58,237,0.7)] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:ring-offset-2 focus:ring-offset-[#DBEAFE]">
                Download CV
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition duration-300 group-hover:translate-y-0.5">
                  <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12" /><path d="m6.5 10.5 5.5 5.5 5.5-5.5" /><path d="M4 20h16" /></svg>
                </span>
              </a>
            </div>
            </div>
          </div>
        </Reveal>
        <footer className="text-center text-sm text-[#667085] mt-10">
          © {new Date().getFullYear()} Arsad Ansari · Founder — Rehanza &amp; Doctoolkit
        </footer>
      </section>
    </div>
  );
};

export default Contact;
