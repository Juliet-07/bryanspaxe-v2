import { Link } from "react-router-dom";
import { useApp } from "../../context/AppProvider";
import { pageTitle } from "../../lib/routes";

/** A router Link that plays the page-wipe transition when it changes page. */
export default function TLink({ to, onClick, children, ...rest }) {
  const { go } = useApp();
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === "_blank") return;
    e.preventDefault();
    go(to, pageTitle(to));
  };
  return (
    <Link to={to} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
