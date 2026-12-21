import './globals.css';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HeaderNav from '../components/HeaderNav';

export const metadata = {
  title: 'Golden Glades Middle School | Careers Portal',
  description:
    'Explore instructional, student services, and administrative opportunities at Golden Glades Middle.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col font-sans antialiased">
        {/* MAIN STICKY HEADER */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/logo.png"
                alt="Golden Glades Middle School logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
                priority
              />
              <div>
                <h1 className="font-extrabold text-slate-900 text-base leading-tight group-hover:text-[#0F294A] transition-colors">
                  Golden Glades Middle School
                </h1>
                <p className="text-[10px] text-[#0F294A] font-bold uppercase tracking-wider">
                  Careers &amp; Recruitment Portal
                </p>
              </div>
            </Link>

            <HeaderNav />
          </div>
        </header>

        {/* MAIN PAGE CONTENT */}
        <main className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-[#0b1329] text-slate-400 text-xs py-10 border-t border-slate-800 mt-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-white font-bold text-sm">Golden Glades Middle School</p>
              <p className="text-slate-400">
                © {new Date().getFullYear()} Golden Glades Middle School Network. All rights reserved.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-medium text-slate-300">
              <a
                href="https://www.goldengladesms.org"
                className="hover:text-white transition"
              >
                School Home
              </a>
              <a
                href="https://docs.google.com/document/d/1Xnj7lx0IUZkjOiRcJS3ilMJSTYzlpuZSFnpbgfa1EK8/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Code of Conduct &amp; Handbook
              </a>
              <a
                href="https://account.goldengladesms.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Account Portal
              </a>
              <a
                href="https://staffdocs.goldengladesms.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Staff Docs
              </a>
              <Link
                href="/recruiter/login"
                className="hover:text-white transition"
              >
                Recruiter Portal
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
