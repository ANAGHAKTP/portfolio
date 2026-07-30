"use client";

import { contactData } from "@/data/portfolio";

import { useState } from 'react';

export default function Contact() {
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error
    const [messageLength, setMessageLength] = useState(0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status === 'submitting') return;

        setStatus('submitting');
        const form = e.target;
        const formData = new FormData(form);

        // 🛡️ Sentinel: Check honeypot field to prevent automated spam
        const botField = formData.get('bot-field');
        if (botField) {
            console.warn('Bot detected.');
            setStatus('success');
            form.reset();
            setTimeout(() => setStatus('idle'), 3000);
            return;
        }

        // 🛡️ Sentinel: Strict email validation
        const emailField = formData.get(contactData.contactForm.fieldIds.email);
        if (emailField && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.toString())) {
            console.error('Submission error: Invalid email format.');
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
            return;
        }

        // 🛡️ Sentinel: Basic XSS sanitization (converting < and > to HTML entities)
        const sanitizedData = new FormData();
        for (const [key, value] of formData.entries()) {
            if (typeof value === 'string') {
                sanitizedData.append(key, value.replace(/</g, '&lt;').replace(/>/g, '&gt;'));
            } else {
                sanitizedData.append(key, value);
            }
        }

        // 🛡️ Sentinel: Enforce a timeout to prevent client-side resource exhaustion
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);

        try {
            // 🛡️ Sentinel: Use trusted config source for action instead of DOM attribute to prevent hijacking
            await fetch(contactData.contactForm.action, {
                method: 'POST',
                body: sanitizedData,
                mode: 'no-cors',
                signal: controller.signal,
            });
            clearTimeout(timeoutId);
            setStatus('success');
            form.reset();
            setTimeout(() => setStatus('idle'), 3000);
        } catch (error) {
            clearTimeout(timeoutId);
            // 🛡️ Sentinel: Sanitize error logging to avoid leaking internal details
            console.error('Submission error: The request failed or timed out.');
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };
    return (
        <section className="py-24 px-8 lg:px-20 bg-forest text-cream" id="contact">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
                <h2 className="text-7xl lg:text-9xl font-serif font-bold uppercase tracking-tighter mb-8 leading-none">
                    Get in <br /> touch
                </h2>

                <p className="text-xl lg:text-2xl font-sans opacity-60 max-w-2xl mb-16 leading-relaxed">
                    Let&apos;s build something beautiful together. Reach out for collabs or just a chat!
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full items-start">
                    {/* Contact Info & Socials */}
                    <div className="space-y-12 text-left">
                        <div className="space-y-4">
                            <h3 className="text-3xl font-serif font-bold text-mustard uppercase italic">Email</h3>
                            <a href={`mailto:${contactData.email}`} className="text-4xl lg:text-5xl font-serif font-medium hover:text-mustard transition-colors break-all">
                                {contactData.email}
                            </a>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-3xl font-serif font-bold text-mustard uppercase italic">Socials</h3>
                            <div className="flex flex-wrap gap-8">
                                {contactData.socials.map((social, index) => (
                                    <a
                                        key={index}
                                        className="text-2xl font-sans font-bold hover:text-mustard transition-colors border-b-2 border-transparent hover:border-mustard pb-1"
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {social.platform}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="w-full">
                        <form
                            action={contactData.contactForm.action}
                            method="POST"
                            onSubmit={handleSubmit}
                            className="space-y-8"
                        >
                            {/* Hidden Fields for Google Form */}
                            {contactData.contactForm.hiddenFields && Object.entries(contactData.contactForm.hiddenFields).map(([name, value]) => (
                                <input key={name} type="hidden" name={name} value={value} />
                            ))}

                            {/* 🛡️ Sentinel: Honeypot field to prevent automated bot spam */}
                            <input
                                type="text"
                                name="bot-field"
                                className="sr-only"
                                tabIndex="-1"
                                aria-hidden="true"
                                autoComplete="off"
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2 text-left relative group">
                                    <label htmlFor="name" className="text-sm font-bold uppercase tracking-widest opacity-60 group-focus-within:text-mustard transition-colors duration-300">
                                        Name<span className="text-mustard ml-1" aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="name"
                                        name={contactData.contactForm.fieldIds.name}
                                        type="text"
                                        required
                                        maxLength={100}
                                        className="w-full bg-transparent border-b border-cream/20 py-4 focus:outline-none text-xl font-serif text-cream placeholder-cream/20"
                                        placeholder="Your Name"
                                    />
                                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-mustard group-focus-within:w-full transition-all duration-500"></span>
                                </div>
                                <div className="space-y-2 text-left relative group">
                                    <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest opacity-60 group-focus-within:text-mustard transition-colors duration-300">
                                        Email<span className="text-mustard ml-1" aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="email"
                                        name={contactData.contactForm.fieldIds.email}
                                        type="email"
                                        required
                                        maxLength={150}
                                        className="w-full bg-transparent border-b border-cream/20 py-4 focus:outline-none text-xl font-serif text-cream placeholder-cream/20"
                                        placeholder="your@email.com"
                                    />
                                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-mustard group-focus-within:w-full transition-all duration-500"></span>
                                </div>
                            </div>
                            <div className="space-y-2 text-left relative group">
                                <div className="flex justify-between items-end">
                                    <label htmlFor="message" className="text-sm font-bold uppercase tracking-widest opacity-60 group-focus-within:text-mustard transition-colors duration-300">
                                        Message<span className="text-mustard ml-1" aria-hidden="true">*</span>
                                    </label>
                                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-40">
                                        {messageLength} / 2000
                                    </span>
                                </div>
                                <textarea
                                    id="message"
                                    name={contactData.contactForm.fieldIds.message}
                                    rows="1"
                                    required
                                    maxLength={2000}
                                    className="w-full bg-transparent border-b border-cream/20 py-4 focus:outline-none text-xl font-serif text-cream resize-none overflow-hidden placeholder-cream/20"
                                    placeholder="Write something nice..."
                                    onChange={(e) => setMessageLength(e.target.value.length)}
                                    onInput={(e) => { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; }}
                                ></textarea>
                                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-mustard group-focus-within:w-full transition-all duration-500"></span>
                            </div>
                            <button
                                type="submit"
                                aria-disabled={status === 'submitting'}
                                aria-live="polite"
                                onClick={(e) => status === 'submitting' && e.preventDefault()}
                                className="w-full lg:w-max bg-mustard text-black font-bold py-6 px-16 rounded-badge text-lg hover:opacity-90 transition-all flex items-center justify-center gap-4 aria-disabled:opacity-70 aria-disabled:cursor-not-allowed"
                            >
                                {status === 'idle' && <>Send Message <span className="material-icons" aria-hidden="true">east</span></>}
                                {status === 'submitting' && <>Sending... <span className="material-icons animate-spin" aria-hidden="true">autorenew</span></>}
                                {status === 'success' && <>Sent! <span className="material-icons text-green-700" aria-hidden="true">check_circle</span></>}
                                {status === 'error' && <>Error <span className="material-icons text-red-700" aria-hidden="true">error</span></>}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
