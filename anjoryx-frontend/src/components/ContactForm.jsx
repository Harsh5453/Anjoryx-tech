import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Mail } from 'lucide-react';
import Button from './Button';
import { API_BASE_URL, CONTACT_EMAIL } from '../utils/config';
import { services } from '../data/services';
import { products } from '../data/products';

const PROJECT_TYPES = [...services.map((s) => s.type), ...products.map((p) => `${p.name} enquiry`), 'Something else'];
const BUDGETS = ['Under ₹5,000', '₹5,000–₹15,000', '₹15,000–₹50,000', '₹50,000+', 'Not sure'];
const EMPTY = { name: '', email: '', company: '', phone: '', service: '', budget: '', message: '' };
const FIELD_ORDER = ['name', 'email', 'company', 'phone', 'service', 'budget', 'message'];

// Mirrors the backend's validation rules for instant feedback. The server still checks.
function validate(f) {
  const e = {};
  const name = f.name.trim();
  const email = f.email.trim();
  const message = f.message.trim();
  if (name.length < 2) e.name = name ? 'Use at least 2 characters.' : 'Enter your name.';
  if (!email) e.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = 'Enter an email address like name@company.com.';
  if (f.phone.trim() && !/^[0-9+()\-\s]{6,20}$/.test(f.phone.trim())) e.phone = 'Use 6–20 characters: digits, spaces, + ( ) -';
  if (!f.service) e.service = 'Choose a project type.';
  if (!message) e.message = 'Tell us about your project.';
  else if (message.length < 20) e.message = `Add a little more detail (${message.length} of 20 characters).`;
  return e;
}

function mailtoLink(f) {
  const body = [
    `Name: ${f.name}`, `Email: ${f.email}`,
    f.company && `Company: ${f.company}`, f.phone && `Phone: ${f.phone}`,
    `Project type: ${f.service}`, f.budget && `Budget: ${f.budget}`,
    '', f.message,
  ].filter((line) => line !== false && line !== '').join('\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${f.name}`)}&body=${encodeURIComponent(body.slice(0, 1800))}`;
}

export default function ContactForm() {
  const [params] = useSearchParams();
  const requested = params.get('type');
  const [form, setForm] = useState(() => ({ ...EMPTY, service: PROJECT_TYPES.includes(requested) ? requested : '' }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | drafted | error
  const [errorMessage, setErrorMessage] = useState('');
  const [draftHref, setDraftHref] = useState('');
  const sending = useRef(false);
  const trap = useRef(null);
  // Without a backend address the form cannot send, and says so.
  const online = Boolean(API_BASE_URL);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  }

  function focusFirst(found) {
    const first = FIELD_ORDER.find((k) => found[k]);
    if (first) document.getElementById(`cf-${first}`)?.focus();
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (sending.current) return;
    const found = validate(form);
    setErrors(found);
    setErrorMessage('');
    if (Object.keys(found).length) {
      setStatus('idle');
      focusFirst(found);
      return;
    }
    // Honeypot: people never see this field, simple bots fill it in.
    if (trap.current?.value) {
      setStatus('error');
      setErrorMessage('This message could not be sent.');
      return;
    }
    const clean = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    if (!online) {
      const href = mailtoLink(clean);
      setDraftHref(href);
      setStatus('drafted');
      window.location.href = href;
      return;
    }
    sending.current = true;
    setStatus('sending');
    try {
      const { submitContactForm } = await import('../services/contactApi');
      await submitContactForm(clean);
      setForm(EMPTY);
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || 'Your message was not sent. Please try again.');
      if (err.fieldErrors) {
        setErrors(err.fieldErrors);
        focusFirst(err.fieldErrors);
      }
    } finally {
      sending.current = false;
    }
  }

  const shell = 'rounded-xl border border-line bg-surface p-5 shadow-panel sm:p-8';

  if (status === 'sent' || status === 'drafted') {
    const sent = status === 'sent';
    return (
      <div className={`${shell} flex min-h-[24rem] flex-col items-start justify-center`} role="status">
        {sent ? <CheckCircle2 size={36} aria-hidden="true" className="text-tealText" /> : <Mail size={36} aria-hidden="true" className="text-brand" />}
        <h3 className="mt-5 text-2xl font-semibold">{sent ? 'Message sent' : 'Finish in your email app'}</h3>
        <p className="mt-3 max-w-md leading-relaxed">
          {sent
            ? 'We have your project details and will reply by email.'
            : `We opened a draft to ${CONTACT_EMAIL}. Nothing has been sent yet: press send in your email app. If no draft appeared, write to us at that address.`}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {!sent && <a href={draftHref} className="text-link min-h-[44px] items-center">Open the draft again</a>}
          <Button variant="secondary" onClick={() => setStatus('idle')}>{sent ? 'Send another message' : 'Back to the form'}</Button>
        </div>
      </div>
    );
  }

  const busy = status === 'sending';
  const common = (name) => ({
    id: `cf-${name}`,
    name,
    value: form[name],
    onChange,
    className: 'field',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `cf-${name}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={busy} aria-label="Project enquiry" className={shell}>
      {status === 'error' && (
        <div role="alert" className="mb-6 flex items-start gap-3 rounded-lg border border-red-600/40 bg-red-600/5 p-4 text-sm text-red-800 dark:text-red-300">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          <p>
            {errorMessage} <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">Email us instead</a> if it keeps happening.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field name="name" label="Name" error={errors.name}><input {...common('name')} autoComplete="name" maxLength={120} required /></Field>
        <Field name="email" label="Business email" error={errors.email}><input {...common('email')} type="email" autoComplete="email" maxLength={160} required /></Field>
        <Field name="company" label="Company name" optional error={errors.company}><input {...common('company')} autoComplete="organization" maxLength={160} /></Field>
        <Field name="phone" label="Phone" optional error={errors.phone}><input {...common('phone')} type="tel" autoComplete="tel" maxLength={20} /></Field>
        <Field name="service" label="Project type" error={errors.service}>
          <select {...common('service')} required>
            <option value="">Choose one</option>
            {PROJECT_TYPES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <Field name="budget" label="Budget range" optional error={errors.budget}>
          <select {...common('budget')}>
            <option value="">Choose one</option>
            {BUDGETS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
      </div>
      <div className="mt-5">
        <Field name="message" label="Message" error={errors.message}>
          <textarea {...common('message')} rows={5} maxLength={5000} required placeholder="What are you trying to build or fix, and by when?" />
        </Field>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Leave this empty<input ref={trap} type="text" name="anj_ref_code" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <Button type="submit" disabled={busy} className="mt-7 w-full sm:w-auto">
        {busy && <Loader2 size={16} aria-hidden="true" className="animate-spin" />}
        {busy ? 'Sending…' : online ? 'Send message' : 'Open email draft'}
      </Button>
      {!online && <p className="mt-3 text-sm">This opens your email app with the details filled in.</p>}
    </form>
  );
}

function Field({ name, label, optional, error, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={`cf-${name}`} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-body">(optional)</span>}
      </label>
      {children}
      {error && <p id={`cf-${name}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">{error}</p>}
    </div>
  );
}
