import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck, Clock, Droplet, Dumbbell, Waves } from 'lucide-react';
import logo from '../logo.png';
import { useLanguage } from '../contexts/LanguageContext';

const highlights = [
  'Free to use',
  'Matched to your level',
  'Videos picked by a swim instructor',
  '2 sessions per week',
  'Great for beginners',
];

// Keep these in step with the real content (ContentPage, LearnPage, ExercisePage)
const stats = [
  { value: '13', label: 'curated videos' },
  { value: '7', label: 'common problems solved' },
  { value: '6', label: 'training programs' },
  { value: '40', label: 'minutes per session' },
];

const fundamentals = [
  { icon: Droplet, title: 'Water Comfort', description: 'Getting comfortable in water' },
  { icon: Waves, title: 'Floating', description: 'Mastering body position' },
  { icon: Dumbbell, title: 'Stroke Technique', description: 'Efficient movement patterns' },
  { icon: Clock, title: 'Timing', description: 'Coordination & Sync' },
];

const problems = ['Legs Sink in Freestyle', 'Body Sinks While Swimming', 'water comfort issues'];

const primaryButton =
  'inline-flex items-center justify-center gap-3 rounded-full bg-sky-400 px-8 py-4 text-lg font-bold text-navy-950 shadow-lg shadow-sky-400/30 transition-colors duration-200 hover:bg-sky-300';
const secondaryButton =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-sky-300/40 px-8 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:border-sky-300 hover:bg-white/5';
const card = 'rounded-3xl border border-sky-300/20 bg-navy-900/70';

const HomePage = ({ onFindProgram }) => {
  const { t } = useLanguage();
  const [showStickyButton, setShowStickyButton] = useState(false);

  // On phones, keep the main action in reach once the hero button scrolls away
  useEffect(() => {
    const handleScroll = () => setShowStickyButton(window.scrollY > 700);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="mx-auto max-w-6xl text-white">
      {/* Hero */}
      <section className="grid items-center gap-12 pb-16 pt-24 lg:grid-cols-[1.15fr_1fr] lg:pt-32">
        <div className="text-center lg:text-start">
          <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-navy-900/70 px-5 py-2 text-sm text-sky-100">
            <Waves size={18} className="text-sky-400" aria-hidden="true" />
            {t('Created by a swim instructor')}
          </p>
          <h1 className="mb-6 text-[2.5rem] font-black leading-[1.15] min-[420px]:text-5xl sm:text-6xl">
            <span className="block">{t('Learn to swim')}</span>
            <span className="block text-sky-300">{t('the smart way')}</span>
            <span className="block">{t("even if you're")}</span>
            <span className="block text-sky-400">{t('just starting out')}</span>
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-sky-100/80 lg:mx-0">
            {t('Answer a few short questions, get a program that fits your level, and move forward step by step. Calmly, clearly, at your own pace.')}
          </p>
          <div className="mb-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <button type="button" onClick={onFindProgram} className={primaryButton}>
              {t('Find my program')}
              <ArrowRight size={22} className="rtl:rotate-180" aria-hidden="true" />
            </button>
            <Link to="/content" className={secondaryButton}>
              {t('Browse Videos')}
            </Link>
          </div>
          <ul className="flex flex-wrap justify-center gap-3 lg:justify-start">
            {highlights.map((text) => (
              <li
                key={text}
                className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-navy-900/60 px-4 py-2 text-sm text-sky-100"
              >
                <CircleCheck size={18} className="text-sky-400" aria-hidden="true" />
                {t(text)}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-[2.5rem] border border-sky-300/30 bg-gradient-to-b from-sky-200 to-sky-300 shadow-2xl shadow-sky-500/20 lg:aspect-square">
          <svg viewBox="0 0 400 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M0 215 Q50 195 100 215 T200 215 T300 215 T400 215 V400 H0Z" fill="#38bdf8" />
          </svg>
          <img src={logo} alt="Swim Advisor" className="absolute left-1/2 top-[6%] h-[82%] -translate-x-1/2" />
          <svg viewBox="0 0 400 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M0 285 Q50 265 100 285 T200 285 T300 285 T400 285 V400 H0Z" fill="#0ea5e9" fillOpacity="0.85" />
            <path d="M0 325 Q50 308 100 325 T200 325 T300 325 T400 325 V400 H0Z" fill="#0369a1" fillOpacity="0.85" />
          </svg>
        </div>
      </section>

      {/* Numbers */}
      <section className={`${card} mb-20 grid grid-cols-2 gap-y-10 px-6 py-10 text-center md:grid-cols-4`}>
        {stats.map(({ value, label }) => (
          <div key={label}>
            <p className="text-4xl font-black text-sky-300 sm:text-5xl">{value}</p>
            <p className="mt-2 text-sky-100/75">{t(label)}</p>
          </div>
        ))}
      </section>

      {/* Fundamentals */}
      <section className="mb-20">
        <h2 className="mb-4 text-center text-4xl font-black">{t('The Fundamentals')}</h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-lg text-sky-100/75">
          {t('these 4 fundamentals are the streamline of swimming')}
        </p>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fundamentals.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className={`${card} flex items-center gap-5 p-6 sm:block`}>
              <div className="flex flex-shrink-0 items-center justify-between sm:mb-6">
                <span className="rounded-2xl bg-sky-400/15 p-3 text-sky-300">
                  <Icon size={30} aria-hidden="true" />
                </span>
                <span className="hidden text-4xl font-black text-sky-300/30 sm:block">{index + 1}</span>
              </div>
              <div>
                <h3 className="mb-1 text-xl font-bold">{t(title)}</h3>
                <p className="text-sky-100/75">{t(description)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Problems */}
      <section className="mb-20">
        <h2 className="mb-4 text-center text-4xl font-black">{t('Sound familiar?')}</h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-lg text-sky-100/75">
          {t('Every problem has simple fixes and a video that shows how.')}
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {problems.map((title) => (
            <Link
              key={title}
              to="/learn"
              className={`${card} flex items-center justify-between gap-4 p-6 text-lg font-bold transition-colors duration-200 hover:border-sky-300/60`}
            >
              {t(title)}
              <ArrowRight size={22} className="flex-shrink-0 text-sky-400 rtl:rotate-180" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="rounded-[2.5rem] border border-sky-300/25 bg-gradient-to-br from-sky-600/50 to-navy-900 px-6 py-14 text-center">
        <h2 className="mb-4 text-3xl font-black sm:text-4xl">{t('Ready to Transform Your Swimming?')}</h2>
        <p className="mb-8 text-lg text-sky-100/85">{t('A few short questions, and you have a program to start with.')}</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <button type="button" onClick={onFindProgram} className={primaryButton}>
            {t('Find my program')}
            <ArrowRight size={22} className="rtl:rotate-180" aria-hidden="true" />
          </button>
          <Link to="/learn" className={secondaryButton}>
            {t('Start Learning')}
          </Link>
        </div>
      </section>

      {showStickyButton && (
        <div className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-navy-950 to-transparent px-4 pb-4 pt-10 md:hidden">
          <button type="button" onClick={onFindProgram} className={`${primaryButton} w-full`}>
            {t('Find my program')}
            <ArrowRight size={22} className="rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;
