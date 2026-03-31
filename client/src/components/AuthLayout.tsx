'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

const springs = {
  smooth: { type: 'spring' as const, stiffness: 300, damping: 30 },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      {/* Header — minimal */}
      <header className="border-b border-border bg-white">
        <div className="container-main flex items-center py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-lg font-extrabold text-white">
              M
            </span>
            <span className="flex items-center">
              <span className="text-xl font-extrabold text-brand-900">Marché</span>
              <span className="text-xl font-extrabold text-brand-500">.io</span>
            </span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
          }}
          className="w-full max-w-[440px]"
        >
          {/* Title */}
          <motion.div variants={fadeUp} transition={springs.smooth} className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-900">{title}</h1>
            <p className="mt-2 text-sm text-muted">{subtitle}</p>
          </motion.div>

          {/* Card */}
          <motion.div
            variants={fadeUp}
            transition={springs.smooth}
            className="rounded-xl border border-border bg-white p-6 sm:p-8 shadow-sm"
          >
            {children}
          </motion.div>
        </motion.div>
      </main>

      {/* Footer — minimal */}
      <footer className="border-t border-border bg-white py-4">
        <div className="container-main flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <span>© 2026 Marché.io — All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-brand-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-600 transition-colors">Help</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
