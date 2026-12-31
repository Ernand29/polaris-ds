import * as React from "react";

const SCRIPT = `(function(){try{var t=localStorage.getItem("polaris-theme")||"system";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

/** Inline pre-paint script that applies the saved theme and prevents a flash. Render in <head>. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
