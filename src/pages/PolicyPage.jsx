import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const POLICY_SECTIONS = {
  shipping: {
    eyebrow: 'DISPATCH & LOGISTICS',
    title: 'Shipping & Delivery Policy',
    updated: 'Updated November 2026',
    blocks: [
      {
        heading: 'Dispatch Timelines',
        body: 'Ready-to-ship cotton kurtis, men\'s kurtas, and handloom sarees dispatch within 24–48 business hours from our Delhi NCR studio. Orders with custom blouse stitching (+₹650) or bespoke measurements require 3–5 business days for tailoring and finishing.'
      },
      {
        heading: 'Complimentary Shipping & Express Air',
        body: 'Enjoy complimentary insured shipping across India on all orders of ₹5,000 and above. Orders below ₹5,000 carry a flat ₹199 courier fee. Express 1–2 day air delivery is available at ₹250.'
      },
      {
        heading: 'International Shipping (USA, UK, UAE, Singapore)',
        body: 'We ship worldwide via DHL Express within 6–9 business days. Switch your currency at the top of the page to view live USD and GBP pricing.'
      }
    ]
  },
  returns: {
    eyebrow: 'PATRON PEACE OF MIND',
    title: '7-Day Easy Exchange & Return Policy',
    updated: 'Updated November 2026',
    blocks: [
      {
        heading: '7-Day Hassle-Free Exchange',
        body: 'Unworn garments with original tags and packaging are eligible for a complimentary size exchange or Queens Atelier store credit within 7 days of delivery. Schedule reverse pickup directly from our Track Order page.'
      },
      {
        heading: 'Complimentary Alterations',
        body: 'Every kurti and kurta includes a 1.5" inner seam allowance. Need a sleeve or length tweak? Request an atelier alteration within 7 days of delivery.'
      },
      {
        heading: 'Custom-Stitched Exceptions',
        body: 'Blouses stitched to custom measurements and sarees with requested fall-pico finishing are final sale unless there is a transit defect or tailoring error, which we rectify free of cost.'
      }
    ]
  },
  privacy: {
    eyebrow: 'DATA PROTECTION',
    title: 'Privacy Policy & Terms of Service',
    updated: 'Updated November 2026',
    blocks: [
      {
        heading: 'Your Measurements & Personal Data',
        body: 'Contact details, shipping addresses, and custom tailoring measurements saved in your Patron Profile are used solely to fulfill your orders and personalize sizing. We never sell or share patron data with third-party advertisers.'
      },
      {
        heading: 'Handloom Craft Disclaimer',
        body: 'Natural vegetable dyes, hand-block prints, and pit-loom weaves may carry subtle variations in motif placement and slub texture—these are hallmarks of authentic handmade craftsmanship.'
      }
    ]
  },
  faq: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    title: 'Atelier Help & FAQs',
    updated: '2026 Edition',
    blocks: [
      {
        heading: 'Do sarees include a blouse piece?',
        body: 'Yes! Every saree includes a coordinated 0.8m–1.0m unstitched blouse piece. You can also opt for custom blouse stitching (+₹650) and hand-hemmed fall & pico (+₹250) right on the product page.'
      },
      {
        heading: 'Will pure cotton kurtis shrink after washing?',
        body: 'All Queens Collection cottons and mulmuls are pre-washed and pre-shrunk in our studio before cutting. Gentle cold wash with mild detergent preserves color and drape for years.'
      },
      {
        heading: 'How do I order matching couple sets?',
        body: 'Visit any Coordinated Couple Edition kurti or men\'s kurta page and click the "Coordinated Couple Edition" card to add your partner\'s matching silhouette in the exact same fabric and block print.'
      }
    ]
  }
};

export default function PolicyPage({ section }) {
  const location = useLocation();
  const resolvedKey =
    section ||
    (location.pathname.includes('return')
      ? 'returns'
      : location.pathname.includes('privacy') || location.pathname.includes('terms')
      ? 'privacy'
      : location.pathname.includes('faq')
      ? 'faq'
      : 'shipping');

  const data = POLICY_SECTIONS[resolvedKey] || POLICY_SECTIONS.shipping;

  return (
    <div className="w-full bg-[#FCF9F8] text-primary min-h-screen py-10 sm:py-16 px-4 sm:px-8 lg:px-[2.5cm]">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap gap-2 mb-8 border-b border-outline-variant/25 pb-4">
          {[
            { to: '/policies/shipping', label: 'Shipping & Delivery', key: 'shipping' },
            { to: '/policies/returns', label: '7-Day Exchange & Returns', key: 'returns' },
            { to: '/policies/privacy', label: 'Privacy & Terms', key: 'privacy' },
            { to: '/faq', label: 'FAQs', key: 'faq' }
          ].map((tab) => (
            <Link
              key={tab.key}
              to={tab.to}
              className={`px-4 py-2 font-label-caps text-[10px] tracking-wider border ${
                resolvedKey === tab.key
                  ? 'bg-[#121110] text-[#D4AF37] border-[#121110] font-semibold'
                  : 'bg-white border-outline-variant/30 text-on-surface-variant hover:border-black'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        <div className="bg-white border border-outline-variant/25 p-6 sm:p-10 shadow-sm">
          <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.3em] uppercase font-semibold block mb-1">
            {data.eyebrow}
          </span>
          <h1 className="font-display-xl text-2xl sm:text-4xl text-primary mb-2">{data.title}</h1>
          <p className="font-label-caps text-[10px] text-on-surface-variant mb-8">{data.updated}</p>

          <div className="space-y-6">
            {data.blocks.map((blk, i) => (
              <div key={i} className="border-b border-outline-variant/15 pb-5 last:border-b-0 last:pb-0">
                <h2 className="font-cinzel text-lg text-primary font-semibold mb-2">{blk.heading}</h2>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant font-light leading-relaxed">{blk.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
