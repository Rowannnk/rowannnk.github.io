import type { FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, Send } from "lucide-react";

function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "");
    const message = String(formData.get("message") ?? "");

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t-2 border-[#111827] bg-[#F8F8F5] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute inset-0 opacity-20"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 border-2 border-[#111827] bg-[#FFD600] px-3 py-2 shadow-[3px_3px_0px_#111827]">
            <Mail size={15} />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              Get in touch
            </span>
          </div>

          <h2 className="mt-7 max-w-4xl font-heading text-5xl font-bold leading-tight tracking-tight text-[#111827] sm:text-6xl lg:text-7xl">
            Let's build
            <br />
            something <span className="text-[#2563EB]">great.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            Have an idea, an interesting project, or an opportunity to
            collaborate? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 translate-x-2 translate-y-2 border-2 border-[#111827] bg-[#FFD600]" />

            <div className="relative flex h-full flex-col border-2 border-[#111827] bg-[#2563EB] p-7 text-white sm:p-9">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-blue-100">
                Let's connect
              </span>

              <h3 className="mt-5 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                Have a project in mind?
              </h3>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                I'm always interested in discussing new projects, creative
                ideas, and opportunities to build something meaningful.
              </p>

              <div className="mt-10 border-t-2 border-dashed border-blue-300 pt-7">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-100">
                  Email me
                </span>

                <a
                  href="mailto:YOUR_EMAIL@example.com"
                  className="mt-3 flex items-center gap-2 break-all text-base font-bold transition-colors hover:text-[#FFD600]"
                >
                  kminkhant2817@gmail.com
                  <ArrowUpRight size={17} className="shrink-0" />
                </a>
              </div>

              <div className="mt-auto flex gap-3 pt-10">
                <a
                  href="https://github.com/Rowannnk"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center border-2 border-white bg-white text-[#111827] transition-transform hover:-translate-y-1"
                >
                  <span className="font-bold text-sm">GH</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/min-khant-kyaw-3ba063348"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center border-2 border-white bg-white text-[#111827] transition-transform hover:-translate-y-1"
                >
                  <span className="text-sm font-bold">in</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative space-y-5 border-2 border-[#111827] bg-white p-6 shadow-[5px_5px_0px_#111827] sm:p-9"
          >
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-300 pb-5">
              <h3 className="font-heading text-2xl font-bold text-[#111827]">
                Send a message
              </h3>
              <Mail size={22} className="text-[#2563EB]" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-[#111827]"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full border-2 border-[#111827] bg-[#F8F8F5] px-4 py-3 text-sm outline-none transition-shadow focus:shadow-[3px_3px_0px_#2563EB]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-[#111827]"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full border-2 border-[#111827] bg-[#F8F8F5] px-4 py-3 text-sm outline-none transition-shadow focus:shadow-[3px_3px_0px_#2563EB]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-[#111827]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                required
                placeholder="Let's work together"
                className="w-full border-2 border-[#111827] bg-[#F8F8F5] px-4 py-3 text-sm outline-none transition-shadow focus:shadow-[3px_3px_0px_#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-[#111827]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your idea..."
                className="w-full resize-y border-2 border-[#111827] bg-[#F8F8F5] px-4 py-3 text-sm outline-none transition-shadow focus:shadow-[3px_3px_0px_#2563EB]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 border-2 border-[#111827] bg-[#FFD600] px-5 py-3 text-sm font-bold text-[#111827] shadow-[4px_4px_0px_#111827] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              Send message
              <Send size={17} />
            </button>

            <p className="text-center text-xs text-gray-500">
              This form opens your default email application.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
