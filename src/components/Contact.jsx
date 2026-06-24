import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { profile } from "../data/content";
import SectionHeading from "./SectionHeading";
import SocialBadge from "./SocialBadge";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank");
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="section-shell grid lg:grid-cols-[1fr_1.1fr] gap-14">
        <div>
          <SectionHeading
            kicker="07 · Contact"
            title="Let's build something."
            description="Open to Software Development Engineer roles — internships and full-time, starting 2026. Backend, full-stack, and cloud-focused teams especially welcome. Reach out directly or send a message here."
          />

          <div className="space-y-3 mb-8">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-sm text-fog hover:text-signal transition-colors group"
            >
              <span className="w-9 h-9 rounded-lg glass grid place-items-center group-hover:border-signal/40">
                <Mail size={15} />
              </span>
              {profile.email}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <SocialBadge href={profile.socials.github} label="GH" />
            <SocialBadge href={profile.socials.linkedin} label="IN" />
            <SocialBadge href={profile.socials.instagram} label="IG" />
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-6 sm:p-7 space-y-4"
        >
          <Field label="Your name">
            <input
              required
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="User"
              className="form-input"
            />
          </Field>
          <Field label="Your email">
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@abc.com"
              className="form-input"
            />
          </Field>
          <Field label="Message">
            <textarea
              required
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Let's talk about..."
              className="form-input resize-none"
            />
          </Field>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-signal text-void font-semibold text-sm hover:bg-ember transition-colors"
          >
            Send Message <Send size={15} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] uppercase tracking-wider text-fog mb-2">
        {label}
      </span>
      {children}
    </label>
  );
}
