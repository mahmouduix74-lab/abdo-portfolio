import type { Metadata } from "next";
import "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "404" };

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <main className="shell grid min-h-svh content-center gap-6">
          <h1 className="text-6xl sm:text-8xl">اللقطة دي اتقصّت</h1>
          <p className="text-xl">الصفحة مش موجودة. ارجع للأعمال وكمّل من هناك.</p>
          <a href="/ar#work" className="text-link justify-self-start py-2">الأعمال</a>
          <p lang="en" dir="ltr" className="mt-6 text-mist">
            This page does not exist. <a href="/en#work" className="text-link">See the work</a>
          </p>
        </main>
      </body>
    </html>
  );
}
