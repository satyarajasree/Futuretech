import React from 'react';
import { SERVICES } from '../constants';

function Services() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold">Services & Solutions</h2>
      <p className="mt-2 text-slate-600 max-w-3xl">Clear offerings mapped to business outcomes — each service page follows a problem → solution → benefit format with proof points.</p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <div key={s.id} className="p-6 rounded-xl border bg-white hover:shadow-lg transition">
            <div className="text-sm text-sky-600 font-semibold">{s.subtitle}</div>
            <div className="text-lg font-semibold mt-2">{s.title}</div>
            <p className="text-sm text-slate-600 mt-3">{s.blurb}</p>
            <ul className="mt-4 text-sm list-disc pl-5 text-slate-600 space-y-1">
              <li>Assessment & Strategy</li>
              <li>Implementation & Integration</li>
              <li>Managed Services & 24/7 Support</li>
            </ul>
            <div className="mt-4 flex gap-2">
              <button className="px-3 py-2 rounded-md bg-sky-600 text-white text-sm">Request Demo</button>
              <button className="px-3 py-2 rounded-md border text-sm">Talk to Sales</button>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-12">
        <h3 className="text-2xl font-semibold">Industry Solutions</h3>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Finance', 'Healthcare', 'Retail'].map((i) => (
            <div key={i} className="p-4 rounded-lg border bg-slate-50">
              <div className="font-semibold">{i} Solutions</div>
              <div className="text-sm text-slate-600 mt-2">Tailored architecture, compliance, and domain workflows for {i}.</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Services;