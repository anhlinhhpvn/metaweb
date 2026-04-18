/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import './i18n/config';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Solutions } from './components/Solutions';
import { BrandValue } from './components/BrandValue';
import { Platform } from './components/Platform';
import { Contact, Footer } from './components/Contact';

import { ThemeProvider } from './lib/ThemeContext';

export default function App() {
  // Prevent hydration mismatch by ensuring i18n is loaded
  useEffect(() => {
    document.documentElement.lang = 'vi'; // Set default html lang
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen selection:bg-blue-500/30">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Solutions />
          <BrandValue />
          <Platform />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
