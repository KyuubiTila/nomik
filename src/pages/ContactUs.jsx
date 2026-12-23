import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { site } from "../data/site";

const fieldClass = "w-full rounded-xl border border-line px-4 py-3 outline-none focus:border-accent";

function ContactUs() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    emailjs
      .sendForm("service_5lufwfd", "template_bifar38", form.current, "baBoRXnoCfsMnVFWY")
      .then(() => {
        setLoading(false);
        setMessage("Thank you. Your message has been sent, and we will reply shortly.");
        form.current.reset();
      })
      .catch(() => {
        setLoading(false);
        setMessage(`Something went wrong. Please email us directly at ${site.email}.`);
      });
  };

  return (
    <main className="pb-24 pt-36 lg:pb-32">
      <div className="wrap grid gap-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="display mt-5 text-5xl leading-tight sm:text-6xl">
            Tell us about the project.
          </h1>
          <p className="mt-6 max-w-lg leading-8 text-ink/70">
            Share the location, the scope and your timeline. If you have
            drawings, mention that in your message and we will ask you to
            send them by email.
          </p>
          <address className="mt-12 space-y-6 not-italic">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink/50">Office</h2>
              <p className="mt-2">{site.address}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink/50">Phone</h2>
              <p className="mt-2"><a href={site.phoneHref} className="hover:text-brand">{site.phone}</a></p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink/50">Email</h2>
              <p className="mt-2"><a href={`mailto:${site.email}`} className="break-all hover:text-brand">{site.email}</a></p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink/50">Working hours</h2>
              <p className="mt-2">Monday to Friday, 8:00am to 5:00pm</p>
            </div>
          </address>
        </div>

        <form ref={form} onSubmit={sendEmail} className="border border-line p-7 sm:p-10">
          <h2 className="display text-3xl">Project enquiry</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="user_name" className="text-sm font-medium">Full name</label>
              <input id="user_name" type="text" name="user_name" required autoComplete="name" className={`${fieldClass} mt-2`} />
            </div>
            <div>
              <label htmlFor="user_email" className="text-sm font-medium">Email address</label>
              <input id="user_email" type="email" name="user_email" required autoComplete="email" className={`${fieldClass} mt-2`} />
            </div>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="text-sm font-medium">Phone number</label>
              <input id="phone" type="tel" name="phone" autoComplete="tel" className={`${fieldClass} mt-2`} />
            </div>
            <div>
              <label htmlFor="subject" className="text-sm font-medium">Subject</label>
              <input id="subject" type="text" name="subject" required className={`${fieldClass} mt-2`} />
            </div>
          </div>
          <div className="mt-6">
            <label htmlFor="message" className="text-sm font-medium">About your project</label>
            <textarea id="message" name="message" rows="7" required
              placeholder="Location, scope, size and timeline"
              className={`${fieldClass} mt-2`} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? "Sending" : "Send enquiry"}
          </button>
          {message && <p role="status" className="mt-5 text-sm leading-6 text-ink/75">{message}</p>}
        </form>
      </div>
    </main>
  );
}

export default ContactUs;
