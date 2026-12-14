import { useEffect } from "react";

/** Sets the browser tab title. An empty title means the home page. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Bryanspaxe` : "Bryanspaxe Integrated Services";
  }, [title]);
}
