import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { FaInstagram, FaXTwitter, FaTiktok, FaYoutube } from "react-icons/fa6";
import nomikLogo from "../assets/images/nomik-logo.png";
import { site } from "../data/site";

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src={nomikLogo} alt="Nomik Ltd" className="h-16 w-auto bg-white object-contain p-1" />
          <p className="mt-6 max-w-xs text-sm leading-7 text-white/70">
            A Lagos based design and build, contracting and consulting firm.
            Architectural design, building construction, interior fit out and
            project management under one accountable team.
          </p>
          <p className="mt-4 text-sm text-white/50">{site.rc}</p>
          <div className="mt-6 flex gap-3">
            {[
              { href: site.instagram, label: "Nomik Ltd on Instagram", Icon: FaInstagram },
              { href: site.twitter, label: "Nomik Ltd on X, formerly Twitter", Icon: FaXTwitter },
              { href: site.tiktok, label: "Nomik Ltd on TikTok", Icon: FaTiktok },
              { href: site.youtube, label: "Nomik Ltd on YouTube", Icon: FaYoutube },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-lg transition-colors hover:border-accent hover:bg-accent">
                <Icon />
              </a>
            ))}
          </div>
          {/* NEEDS-INFO: Facebook and LinkedIn icons return here once real company URLs are supplied in src/data/site.js. Confirm the YouTube handle, youtube.com/@nomikltd returned 404 when checked on 23 December 2026. */}
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-light">Company</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li><HashLink smooth to="/#about" className="text-white/80 hover:text-white">About</HashLink></li>
            <li><HashLink smooth to="/#services" className="text-white/80 hover:text-white">Services</HashLink></li>
            <li><Link to="/projects" className="text-white/80 hover:text-white">Projects</Link></li>
            <li><Link to="/meet-us" className="text-white/80 hover:text-white">Team</Link></li>
            <li><Link to="/blog" className="text-white/80 hover:text-white">Insights</Link></li>
            <li><a href="/NOMIK-LTD-BROCHURE.pdf" className="text-white/80 hover:text-white">Company brochure (PDF)</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-light">Services</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            <li>Architectural design and 3D</li>
            <li>Building construction</li>
            <li>Interior design and fit out</li>
            <li>Renovation and remodelling</li>
            <li>Project management and consultancy</li>
            <li>Facility maintenance</li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-light">Contact</h2>
          <address className="mt-5 space-y-3 text-sm not-italic leading-7 text-white/80">
            <p>{site.address}</p>
            <p><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></p>
            <p><a href={`mailto:${site.email}`} className="break-all hover:text-white">{site.email}</a></p>
            <p>Working across {site.area}.</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nomik Ltd. All rights reserved.</p>
          <p>Designing. Building. Managing.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
