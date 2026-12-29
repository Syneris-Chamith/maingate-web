import type { Metadata } from "next";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import { SiteProvider } from "./site-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "MainGate | Diagnostics that move care forward",
  description:
    "Trusted laboratory technology, diagnostic solutions and responsive technical support for healthcare teams across Sri Lanka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteProvider>
          <SiteHeader />
          <main className="page-main">{children}</main>
          <SiteFooter />
        </SiteProvider>
      </body>
    </html>
  );
}
