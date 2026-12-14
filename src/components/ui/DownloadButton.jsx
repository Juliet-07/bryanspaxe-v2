import { catalogue } from "../../data/catalogue";
import { Download } from "./Icons";

/** Real file download of the supply catalogue PDF (public/media). */
export default function DownloadButton({ variant = "dark", children = "Download catalogue (PDF)", className = "" }) {
  const v = { primary: "btn-primary", dark: "btn-dark", ghost: "btn-ghost", line: "btn-line" }[variant];
  return (
    <a href={catalogue.pdf} download={catalogue.fileName} className={`btn ${v} ${className}`} data-magnetic="">
      {children}
      <Download />
    </a>
  );
}
