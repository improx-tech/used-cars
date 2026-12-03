import { useState } from 'react';

const INITIAL_FORM = {
  dealerName: '',
  dealership: '',
  email: '',
  contactNumber: '',
  message: '',
};

export default function OnboardingForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState({ text: '', status: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dealerName = form.dealerName.trim();
    const dealership = form.dealership.trim();
    const email = form.email.trim();
    const contactNumber = form.contactNumber.trim();

    if (!dealerName || !dealership || !email || !email.includes('@') || !contactNumber) {
      setFeedback({
        text: 'Please enter your name, dealership, valid work email, and contact number.',
        status: 'error',
      });
      return;
    }

    setFeedback({
      text: `Thank you, ${dealerName}. Your 42–72 hr onboarding request for ${dealership} is confirmed.`,
      status: 'success',
    });
    setForm(INITIAL_FORM);
  };

  return (
    <section className="onboarding-band" id="contact">
      <div className="onboarding-bg">
        <img
          src="/assets/cockpit-detail.jpg"
          alt="Cognac leather and copper switchgear detail"
        />
        <div className="onboarding-vignette" />
      </div>

      <div className="container onboarding-grid">
        <div className="onboarding-copy">
          <p className="eyebrow copper">42–72 HOUR ONBOARDING</p>
          <h2>DEPLOY YOUR DEDICATED TEAM</h2>
          <p>
            Share your details and we will prepare a tailored staffing plan and launch schedule
            within 24 hours.
          </p>

          <div className="contact-direct">
            <div className="contact-direct-item">
              <span className="micro-label">PHONE</span>
              <a href="tel:+14079000208">+1 407 900 0208</a>
            </div>
            <div className="contact-direct-item">
              <span className="micro-label">EMAIL</span>
              <a href="mailto:enquiry@improxgroup.com">enquiry@improxgroup.com</a>
            </div>
          </div>
        </div>

        <form className="editorial-form" id="contactForm" onSubmit={handleSubmit} noValidate>
          <div className="form-grid-2">
            <div className="line-field">
              <label htmlFor="dealerName">YOUR NAME *</label>
              <input
                type="text"
                id="dealerName"
                name="dealerName"
                placeholder="Alex Morgan"
                value={form.dealerName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="line-field">
              <label htmlFor="dealership">DEALERSHIP / GROUP *</label>
              <input
                type="text"
                id="dealership"
                name="dealership"
                placeholder="Apex Motor Group"
                value={form.dealership}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="line-field">
              <label htmlFor="email">WORK EMAIL *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="alex@apexmotors.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="line-field">
              <label htmlFor="contactNumber">CONTACT NUMBER *</label>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                placeholder="(555) 000-0000"
                value={form.contactNumber}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="line-field">
            <label htmlFor="message">MESSAGE</label>
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder="Tell us about your dealership requirements..."
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-sharp btn-white full">
            REQUEST FREE DEMO
          </button>
          <p
            className={`form-feedback${feedback.status ? ` ${feedback.status}` : ''}`}
            id="formMessage"
            aria-live="polite"
          >
            {feedback.text}
          </p>
        </form>
      </div>
    </section>
  );
}
