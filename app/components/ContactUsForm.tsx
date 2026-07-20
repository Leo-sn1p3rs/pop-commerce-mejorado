'use client';

import { useState, FormEvent } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { useLocalization } from '@/app/context/LocalizationContext';
import { Send, User, Mail, MessageSquare } from 'lucide-react';

export default function ContactUsForm() {
  const { homepage } = useLocalization();
  
  const contactForm = homepage?.contactForm || {
    title: "Contact Us",
    description: "We'd love to hear from you.",
    nameLabel: "Name",
    namePlaceholder: "Your Name",
    emailLabel: "Email",
    emailPlaceholder: "Your Email",
    messageLabel: "Message",
    messagePlaceholder: "Your Message",
    buttonText: "Send Message",
    successMessage: "Thank you! Your message has been sent.",
    errorMessage: "Something went wrong. Please try again.",
    captchaError: "reCAPTCHA error. Please try again."
  };

  const { executeRecaptcha } = useGoogleReCaptcha();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!executeRecaptcha) {
      setStatus(contactForm.captchaError);
      return;
    }

    const token = await executeRecaptcha('contact_us');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, token }),
      });

      if (!res.ok) throw new Error('Something went wrong');

      setName('');
      setEmail('');
      setMessage('');
      setStatus(contactForm.successMessage);
      setTimeout(() => setStatus(null), 5000);
    } catch {
      setStatus(contactForm.errorMessage);
    }
  };

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-16">
      <div className="max-w-4xl mx-auto px-6">
        {/* Encabezado mejorado */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-primary-100/80 border border-primary-200/50 text-primary-700 text-xs font-semibold uppercase tracking-wider">
            📬 Contáctanos
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight text-gray-900 drop-shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
            <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-700 bg-clip-text text-transparent">
              {contactForm.title}
            </span>
          </h1>
          <p className="text-gray-500 mt-3 text-base max-w-2xl mx-auto">
            {contactForm.description}
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary-300 rounded-full" />
            <span className="w-3 h-3 rounded-full bg-primary-500/30 border-2 border-primary-400" />
            <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary-300 rounded-full" />
          </div>
        </div>

        {status && (
          <div className={`mb-6 p-4 rounded-xl text-center font-semibold ${
            status.includes('Thank you') 
              ? 'bg-green-50 text-green-700 border border-green-200' 
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {status}
          </div>
        )}

        {/* Formulario con sombras y bordes redondeados */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft hover:shadow-soft-lg transition-shadow duration-300 p-8 md:p-10 space-y-6 border border-gray-100/50"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name Field */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm flex items-center gap-2">
                <User className="w-4 h-4 text-primary-500" />
                {contactForm.nameLabel}
              </label>
              <input
                type="text"
                className="w-full border-2 border-gray-200/80 hover:border-primary-300 focus:border-primary-500 p-3.5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all duration-200 bg-white/50 backdrop-blur-sm shadow-sm"
                placeholder={contactForm.namePlaceholder}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary-500" />
                {contactForm.emailLabel}
              </label>
              <input
                type="email"
                className="w-full border-2 border-gray-200/80 hover:border-primary-300 focus:border-primary-500 p-3.5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all duration-200 bg-white/50 backdrop-blur-sm shadow-sm"
                placeholder={contactForm.emailPlaceholder}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Message Field */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary-500" />
              {contactForm.messageLabel}
            </label>
            <textarea
              rows={6}
              className="w-full border-2 border-gray-200/80 hover:border-primary-300 focus:border-primary-500 p-3.5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/20 transition-all duration-200 bg-white/50 backdrop-blur-sm shadow-sm resize-none"
              placeholder={contactForm.messagePlaceholder}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {/* Submit Button mejorado */}
          <button
            type="submit"
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-[0_6px_0_#3d45c9] hover:shadow-[0_3px_0_#3d45c9] active:shadow-[0_0px_0_#3d45c9] active:translate-y-2 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
            {contactForm.buttonText}
          </button>
        </form>
      </div>
    </section>
  );
}
