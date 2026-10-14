import React from 'react';
import { JOURNAL_ARTICLES } from '../data/products';

export default function JournalPage() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Header */}
      <section className="w-full bg-surface-container-low pt-8 sm:pt-16 pb-10 sm:pb-20 px-margin-mobile lg:px-margin-desktop text-center border-b border-outline-variant/30">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <span className="font-label-caps text-[#8B6508] text-[10px] tracking-[0.3em] uppercase block mb-2 sm:mb-4 font-semibold">
            HOME ATELIER STORIES
          </span>
          <h1 className="font-display-xl text-primary text-2xl sm:text-4xl md:text-6xl mb-3 sm:mb-6">The Queens Journal</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto text-xs sm:text-sm md:text-base font-light leading-relaxed">
            Stories of homegrown designs, pure cotton crafting, homemade sarees, and thoughtful ethnic wear for women and men.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="w-full px-4 sm:px-8 lg:px-[2.5cm] py-8 sm:py-16">
        <div className="max-w-[1840px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-16">
          {JOURNAL_ARTICLES.map((article) => (
            <article key={article.id} className="flex flex-col group cursor-pointer">
              <div className="w-full aspect-[16/10] bg-surface-container overflow-hidden mb-4 sm:mb-6">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex justify-between items-center mb-2 sm:mb-3">
                <span className="font-label-caps text-tertiary-fixed-dim text-[10px] tracking-widest uppercase">{article.category}</span>
                <span className="font-body-md text-on-surface-variant text-xs">{article.date}</span>
              </div>
              <h2 className="font-headline-md text-primary text-lg sm:text-2xl md:text-3xl mb-2 sm:mb-4 group-hover:text-tertiary-fixed-dim transition-colors leading-snug">
                {article.title}
              </h2>
              <p className="font-body-md text-on-surface-variant text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                {article.excerpt}
              </p>
              <button className="font-label-caps text-primary border-b border-primary text-xs self-start pb-1 group-hover:opacity-70">
                READ ARTICLE
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
