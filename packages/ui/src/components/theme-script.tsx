import * as React from "react";

const SCRIPT = `(function(){try{localStorage.removeItem("polaris-theme");}catch(e){}document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";})();`;

/** Inline pre-paint script that enforces Shopify Admin's single light theme and drops any stored theme preference. Render in <head>. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
