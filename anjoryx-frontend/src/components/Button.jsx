import { Link } from 'react-router-dom';

const BASE =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-semibold transition-[transform,background-color,border-color,box-shadow,color] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60';

const VARIANTS = {
  primary:
    'bg-brand text-onBrand hover:-translate-y-0.5 hover:shadow-float disabled:hover:translate-y-0 disabled:hover:shadow-none',
  secondary: 'border border-line bg-surface text-ink hover:border-brand hover:text-brandText',
  onDark: 'bg-white text-navy hover:-translate-y-0.5',
};

/**
 * `to` renders a router link, `href` an external link (new tab),
 * neither renders a <button>.
 */
export default function Button({ children, to, href, variant = 'primary', type = 'button', className = '', ...rest }) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`;
  if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>;
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return <button type={type} className={classes} {...rest}>{children}</button>;
}
