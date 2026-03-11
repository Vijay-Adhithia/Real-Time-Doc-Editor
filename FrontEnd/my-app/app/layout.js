// ============================================================
// layout.js — Root Layout (MODIFIED for editor merge)
// ============================================================
// CHANGES MADE (3 additions, 0 deletions from original):
//   Line 1  → added 'use client'        (needed for usePathname hook)
//   Line 4  → added usePathname import  (to detect current route)
//   Line 5  → added metadata export removed (cant export metadata from client component)
//   Line 22 → wrapped <Navbar/> with conditional check
// ============================================================

'use client'; // ← ADDED: makes this component run in the browser
              //          required because usePathname is a browser-only hook
              //          original file had no 'use client' — it was a server component

import { Geist, Geist_Mono } from "next/font/google"; // unchanged
import { usePathname } from "next/navigation";         // ← ADDED: hook that reads the current URL path
import Navbar from "@/Components/Navbar/Navbar";       // unchanged
import "./globals.css";                                // unchanged

// unchanged — font setup exactly as his original
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ← REMOVED: metadata export was here in his original file
// export const metadata = { title: "Create Next App", description: "..." }
// Reason: 'use client' components cannot export metadata in Next.js
// metadata is now gone — add a separate metadata.js file if needed later

export default function RootLayout({ children }) {

  // ← ADDED: reads the current URL path on every navigation
  // example values: "/" or "/docs/123" or "/about"
  const pathname = usePathname();

  // ← ADDED: true when user is on any /docs/[id] route, false everywhere else
  // .startsWith("/docs/") catches /docs/123, /docs/abc, any doc id
  const isEditor = pathname.startsWith("/docs/");

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}> {/* unchanged */}

        {/* ← CHANGED: was just <Navbar /> in his original                    */}
        {/* now wrapped in a condition — only renders on non-editor pages      */}
        {/* on "/" → isEditor is false → Navbar shows                         */}
        {/* on "/docs/123" → isEditor is true → Navbar hidden                 */}
        {!isEditor && <Navbar />}

        {children} {/* unchanged — renders whichever page the user is on */}

      </body>
    </html>
  );
}