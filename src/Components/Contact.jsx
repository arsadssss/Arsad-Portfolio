import React, { useState } from 'react';
import Reveal from './Reveal';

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
      else { setError('Sorry, the message could not be sent. Please email me directly at arsadsagir@gmail.com.'); }
    } catch {
      setError('Sorry, the message could not be sent. Please email me directly at arsadsagir@gmail.com.');
    }
  };

  const inputCls = 'w-full rounded-xl border border-purple-100 bg-purple-50/60 px-4 py-3 text-sm text-[#10132C] outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-purple-200 placeholder:text-[#667085]';
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <section id="contact" className="pt-16 sm:pt-20 pb-16 scroll-mt-24">
        <Reveal>
          <div className="grad-purple rounded-[28px] px-6 sm:px-10 py-10 sm:py-12 text-white shadow-[0_24px_60px_-20px_rgba(124,58,237,0.5)]">
            <h2 className="text-2xl sm:text-4xl font-extrabold">Let&rsquo;s Build Something Together.</h2>
            <p className="text-purple-100 mt-2 max-w-xl">Have a project, business idea or collaboration in mind? Let&rsquo;s connect.</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              <div>
                <ul className="space-y-3 text-sm sm:text-base">
                  <li><a className="hover:underline" href="mailto:arsadsagir@gmail.com">✉&nbsp; arsadsagir@gmail.com</a></li>
                  <li><a className="hover:underline" href="tel:+918292718573">☎&nbsp; +91-8292718573</a></li>
                  <li><a className="hover:underline" href="https://www.linkedin.com/in/md-arsad-ansari-296682130" target="_blank" rel="noreferrer">LinkedIn — md-arsad-ansari-296682130</a></li>
                  <li><a className="hover:underline" href="https://github.com/arsadssss" target="_blank" rel="noreferrer">GitHub — arsadssss</a></li>
                  <li><a className="hover:underline" href="https://instagram.com/im_4r5h" target="_blank" rel="noreferrer">Instagram — @im_4r5h</a></li>
                  <li>Sitamarhi, Bihar, India</li>
                </ul>
                <a href="https://techgadgetwire.com/Resume/Arsad-Ansari.pdf" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-6 bg-white text-[#7C3AED] font-semibold px-5 py-2.5 rounded-full shadow hover:bg-purple-50 transition focus:outline-none focus:ring-2 focus:ring-white">
                  Download CV ↓
                </a>
              </div>
              <form onSubmit={handleSubmit} className="bg-white rounded-[20px] p-5 sm:p-6 text-[#10132C]" noValidate>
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
