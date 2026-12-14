import TLink from "./TLink";
import { ArrowRight } from "./Icons";

const variants = { primary: "btn btn-primary", ghost: "btn btn-ghost", dark: "btn btn-dark", line: "btn btn-line" };

/** Pill button. Pass `to` for an internal page, `href` for an external link, or neither for a <button>. */
export default function Button({ variant = "primary", to, href, arrow = false, magnetic = true, className = "", children, ...rest }) {
  const cls = `${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight />}
    </>
  );
  const mag = magnetic ? { "data-magnetic": "" } : {};
  if (to) return <TLink to={to} className={cls} {...mag} {...rest}>{content}</TLink>;
  if (href) return <a href={href} className={cls} {...mag} {...rest}>{content}</a>;
  return <button type="button" className={cls} {...mag} {...rest}>{content}</button>;
}
