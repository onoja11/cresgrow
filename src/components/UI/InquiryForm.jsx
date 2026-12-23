import { useState, useRef } from 'react';
import { Check, ArrowUpRight, Plus } from 'lucide-react';
import { services } from '../../data/services';
import { trackEvent } from '../../utils/analytics';
import { Button } from './Button';

export function InquiryForm({ selected, setSelected }) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [draft, setDraft] = useState('');
  const formRef = useRef(null);
  const serviceRef = useRef(null);

  const toggle = (name) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
    setError('');
    setStatus('idle');
  };

  async function submit(event) {
    event.preventDefault();
    if (!selected.length) {
      setError('Choose at least one service so we can direct your inquiry.');
      serviceRef.current?.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!data.name.trim() || data.message.trim().length < 20) {
      setError(
        'Please include your name and at least 20 characters about your project.'
      );
      return;
    }
    const payload = { ...data, services: selected };
    setDraft(
      `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || 'Not provided'}\nServices: ${selected.join(', ')}\nBudget: ${data.budget || 'To be discussed'}\n\n${data.message}`
    );
    setError('');
    setStatus('sending');
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error('Delivery unavailable');
      trackEvent('generate_lead', {
        form_name: 'project_inquiry',
        service_count: selected.length,
      });
      setStatus('success');
      formRef.current.reset();
      setSelected([]);
    } catch {
      setStatus('fallback');
    }
  }

  function downloadBrief() {
    const url = URL.createObjectURL(
      new Blob([draft], { type: 'text/plain;charset=utf-8' })
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cresgrow-project-brief.txt';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      className="inquiry-form"
      onChange={() => {
        if (status !== 'sending') setStatus('idle');
      }}
    >
      <div className="form-row">
        <label>
          Your name <span>*</span>
          <input
            name="name"
            autoComplete="name"
            placeholder="Alex Morgan"
            required
            maxLength={100}
          />
        </label>
        <label>
          Email address <span>*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@yourcompany.com"
            required
            maxLength={254}
          />
        </label>
      </div>
      <label>
        Company or brand <span className="optional">(optional)</span>
        <input
          name="company"
          autoComplete="organization"
          placeholder="What&apos;s your business called?"
          maxLength={150}
        />
      </label>
      <fieldset aria-describedby={error ? 'form-error' : undefined}>
        <legend>
          What can we help you with? <span>*</span>
          <small>Choose one or more.</small>
        </legend>
        <div className="service-options">
          {services.map((s, i) => (
            <label
              key={s.name}
              className={`service-option ${selected.includes(s.name) ? 'selected' : ''}`}
            >
              <input
                ref={i === 0 ? serviceRef : undefined}
                type="checkbox"
                name="service"
                value={s.name}
                checked={selected.includes(s.name)}
                onChange={() => toggle(s.name)}
              />
              <span>
                {selected.includes(s.name) ? (
                  <Check size={13} />
                ) : (
                  <Plus size={13} />
                )}
                {s.short}
                {i === 2 ? ' + SEO' : ''}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Tell us about your project <span>*</span>
        <textarea
          name="message"
          rows={4}
          minLength={20}
          maxLength={5000}
          placeholder="A little about your business, your goals and what you have in mind. Include a launch date if you have one."
          required
        />
      </label>
      <label>
        Project budget <span className="optional">(optional)</span>
        <select name="budget" defaultValue="">
          <option value="">Let&apos;s work it out together</option>
          <option>Under $1,000 USD</option>
          <option>$1,000–$3,000 USD</option>
          <option>$3,000–$5,000 USD</option>
          <option>$5,000–$10,000 USD</option>
          <option>$10,000+ USD</option>
        </select>
      </label>
      <div className="honey" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="form-privacy">
        We&apos;ll use your details only to respond to your inquiry and discuss your
        project.
      </p>
      {error && (
        <p id="form-error" className="form-message error" role="alert">
          {error}
        </p>
      )}
      <Button
        variant="lime"
        type="submit"
        disabled={status === 'sending'}
        className="submit-button"
        loading={status === 'sending'}
      >
        {status === 'sending' ? (
          'Sending your inquiry'
        ) : (
          'Send project inquiry'
        )}
        <ArrowUpRight size={20} />
      </Button>
      <div aria-live="polite" aria-atomic="true">
        {status === 'success' && (
          <div className="form-message success">
            <Check size={20} />
            <div>
              <strong>Your inquiry is on its way.</strong>
              <p>
                Thank you for considering Cresgrow. We&apos;ll follow up at the email
                you provided.
              </p>
            </div>
          </div>
        )}
        {status === 'fallback' && (
          <div className="form-message fallback">
            <strong>Your brief is ready, but hasn&rsquo;t been sent.</strong>
            <p>
              Online delivery is currently unavailable. Send your prepared brief
              through your email app, or download it and email
              cresgrow.co@gmail.com.
            </p>
            <div className="fallback-actions">
              <a
                className="text-link"
                href={`mailto:cresgrow.co@gmail.com?subject=${encodeURIComponent('New project inquiry — Cresgrow')}&body=${encodeURIComponent(draft)}`}
              >
                Open email draft <ArrowUpRight size={16} />
              </a>
              <button type="button" onClick={downloadBrief}>
                Download brief
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}