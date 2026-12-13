"use client";

import { useEffect } from "react";

export default function Tawk() {
  useEffect((() => {
    if (document.getElementById("tawk-script")) return;

    const s1 = document.createElement("script");
    s1.id = "tawk-script";
    s1.async = true;
    s1.src = "https://embed.tawk.to/6b1edbc3840b5c4409e58f73/1k9o8kt1a";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");

    document.head.appendChild(s1);
  }, []);

  return null;
}
