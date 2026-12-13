import Script from "next/script";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Workspace } from "@/components/workspace";
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  userScalable: false,
};
export const metadata: Metadata = {
  title: "GlobalRDP Hub",
  description: "Global RDP plans with secure, personally verified delivery",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Workspace>{children}</Workspace>
        <Script id="tawk-to" strategy="afterInteractive">
  {`
    var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
    (function(){
    var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
    s1.async=true;
    s1.src='https://embed.tawk.to/6b1edbc3840b5c4409e58f73/1k9o8kt1a';
    s1.charset='UTF-8';
    s1.setAttribute('crossorigin','*');
    s0.parentNode.insertBefore(s1,s0);
    })();
  `}
</Script>
      </body>
    </html>
  );
}

