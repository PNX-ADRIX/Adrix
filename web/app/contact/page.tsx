// Ported from ../contact.html by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import ShaderBackdrop from '@/components/three/ShaderBackdrop';
import { SOCIALS, WHATSAPP_URL } from '@/lib/brand';

export const metadata: Metadata = {
  title: "Contact — Adrix",
  description: "Start a project with Adrix. Tell us about your brand and goals; we usually reply within 4 hours.",
};

export default function ContactPage() {
  return (
    <>


        <main id="main">
          <section className="page-hero page-hero--short">
            <ShaderBackdrop className="page-hero__bg" />
            <div className="container">
              <span className="eyebrow" data-hero-fade="">Contact</span>
              <h1 className="display page-hero__title" data-hero-split="">Let's make some <span className="serif">noise.</span></h1>
              <div className="page-hero__meta">
                <p className="lead" data-hero-fade="">Tell us where you are and where you want to be. We usually reply within 4 hours with honest next steps, even if that's "you don't need an agency yet".</p>
                <span className="mono muted" data-hero-fade="">Avg. reply time: 4 hours</span>
              </div>
            </div>
          </section>

          <section className="section section--tight">
            <div className="container contact-grid">
              <aside className="contact-info" data-reveal-group="">
                <div>
                  <span className="eyebrow">Email</span>
                  {/* Contact details: edit EMAIL / WHATSAPP / SOCIALS in lib/brand.ts */}
                  <p className="mt-1"><a className="big link-arrow" href="mailto:work.adrix@gmail.com">work.adrix@gmail.com</a></p>
                </div>
                <div>
                  <span className="eyebrow">Prefer a call?</span>
                  <p className="mt-1 muted">Message us on WhatsApp to book a free 30-minute discovery call, and we'll audit one channel live.</p>
                  <a className="btn mt-2" href={WHATSAPP_URL} target="_blank" rel="noopener"><span className="btn__label"><span data-text="Book a call on WhatsApp">Book a call on WhatsApp</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </div>
                <div className="offices">
                  <div className="office card"><h4>Studio hours</h4><p>Mon–Fri<br />9:00 – 18:00</p></div>
                  <div className="office card"><h4>Working</h4><p>Remote-first,<br />clients worldwide</p></div>
                </div>
                <div>
                  <span className="eyebrow">Follow</span>
                  <div className="socials mt-1">{SOCIALS.map((s) => <a key={s.label} className="link-arrow" href={s.href} target="_blank" rel="noopener">{s.label}</a>)}</div>
                </div>
              </aside>

              {/* Enquiries are delivered by Web3Forms (https://web3forms.com) to the inbox you registered there. */}
              <form className="form card" data-form="" data-endpoint="https://api.web3forms.com/submit" noValidate style={{ padding: 'clamp(1.5rem,4vw,3.2rem)' } as CSSProperties}>
                {/* Web3Forms access key (public, safe in page source). Messages go to work.adrix@gmail.com. */}
                <input type="hidden" name="access_key" value="83fe629c-2d05-4a4e-9e2e-220b70394915" />
                <input type="hidden" name="from_name" value="Adrix website" />
                {/* Honeypot: hidden from people, bots tick it */}
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' } as CSSProperties} />
                <div className="form__fields">
                  <fieldset>
                    <legend>What can we help with?</legend>
                    <div className="chips">
                      <input type="checkbox" id="s-brand" name="services" value="Brand" /><label htmlFor="s-brand">Brand</label>
                      <input type="checkbox" id="s-paid" name="services" value="Performance" /><label htmlFor="s-paid">Paid media</label>
                      <input type="checkbox" id="s-social" name="services" value="Social" /><label htmlFor="s-social">Social &amp; content</label>
                      <input type="checkbox" id="s-web" name="services" value="Web" /><label htmlFor="s-web">Website</label>
                      <input type="checkbox" id="s-seo" name="services" value="SEO" /><label htmlFor="s-seo">SEO</label>
                      <input type="checkbox" id="s-video" name="services" value="Video" /><label htmlFor="s-video">Video</label>
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend>Monthly budget</legend>
                    <div className="chips">
                      <input type="radio" id="b1" name="budget" value="15k-25k" /><label htmlFor="b1">₹15k–25k</label>
                      <input type="radio" id="b2" name="budget" value="25k-40k" /><label htmlFor="b2">₹25k–40k</label>
                      <input type="radio" id="b3" name="budget" value="40k+" /><label htmlFor="b3">₹40k+</label>
                      <input type="radio" id="b4" name="budget" value="not sure" /><label htmlFor="b4">Not sure yet</label>
                    </div>
                  </fieldset>
                  <div className="field-row">
                    <div className="field"><input id="f-name" name="name" type="text" placeholder=" " required autoComplete="name" /><label htmlFor="f-name">Your name *</label><span className="field__line"></span></div>
                    <div className="field"><input id="f-email" name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor="f-email">Email *</label><span className="field__line"></span></div>
                  </div>
                  <div className="field-row">
                    <div className="field"><input id="f-company" name="company" type="text" placeholder=" " autoComplete="organization" /><label htmlFor="f-company">Company</label><span className="field__line"></span></div>
                    <div className="field"><input id="f-site" name="website" type="url" placeholder=" " /><label htmlFor="f-site">Website</label><span className="field__line"></span></div>
                  </div>
                  <div className="field"><textarea id="f-msg" name="message" placeholder=" " required></textarea><label htmlFor="f-msg">Tell us about your goals *</label><span className="field__line"></span></div>
                  <div className="form__error" role="alert" hidden>
                    <span data-error-text=""></span>
                    <a href="mailto:work.adrix@gmail.com">work.adrix@gmail.com</a>
                  </div>
                  <div className="flex between items-center wrap gap-1">
                    <p className="form__note">By sending, you agree to be contacted about your enquiry, as described in our <a href="/privacy/">Privacy Policy</a>.</p>
                    <span data-magnetic=""><button className="btn btn--primary btn--lg" type="submit"><span className="btn__label"><span data-text="Send enquiry">Send enquiry</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></button></span>
                  </div>
                </div>
                <div className="form__success" role="status">
                  <span className="eyebrow">Message received</span>
                  <h2 className="h2 mt-2">Thank you. <span className="serif">Talk soon.</span></h2>
                  <p className="lead mt-2">We'll review your details and usually reply within 4 hours with next steps.</p>
                  <a className="btn mt-3" href="/work/"><span className="btn__label"><span data-text="Browse our work meanwhile">Browse our work meanwhile</span></span><span className="btn__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg></span></a>
                </div>
              </form>
            </div>
          </section>

          <section className="section section--line">
            <div className="container faq-wrap">
              <div><span className="eyebrow">Before you ask</span><h2 className="h2 mt-2" data-split="">What <span className="serif">happens</span> next?</h2></div>
              <div className="faq" data-accordion="single">
                <div className="faq__item" data-acc-item="" data-open=""><button className="faq__q" data-acc-trigger="">1. We review your enquiry<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>A strategist (not a salesperson) looks at your site, ads and socials before we talk.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">2. Discovery call<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>30 minutes on your goals, numbers and constraints, plus a few quick wins you can use whether or not we work together.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">3. Proposal in 5 days<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>A clear plan with scope, timeline, team, pricing and the targets we'll hold ourselves to.</p></div></div>
                <div className="faq__item" data-acc-item=""><button className="faq__q" data-acc-trigger="">4. Kick-off<span className="plus" aria-hidden="true"></span></button><div className="faq__a" data-acc-body=""><p>Onboarding, access, and a discovery sprint. Most clients see their first work within two weeks.</p></div></div>
              </div>
            </div>
          </section>
        </main>


    </>
  );
}
