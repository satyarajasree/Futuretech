import React from 'react';
import { SERVICES } from '../constants';

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="text-xl font-semibold">Rajasree Future Tech</div>
          <p className="mt-2 text-sm text-slate-300">Enterprise IT solutions — Cloud, Data, Security, and AI. HQ: India</p>
        </div>
        <div>
          <div className="font-medium">Services</div>
          <ul className="mt-2 text-sm text-slate-300 space-y-1">
            {SERVICES.slice(0, 4).map((s) => (
              <li key={s.id}>{s.title}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-medium">Contact</div>
          <div className="mt-2 text-sm text-slate-300">hello@rajasree.tech</div>
          <div className="text-sm text-slate-300 mt-1">+91 98765 43210</div>
          <div className="text-sm text-slate-300 mt-4">© {new Date().getFullYear()} Rajasree Future Tech</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;