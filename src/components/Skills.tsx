import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import SkillLogos from './ui/SkillLogos';
import { levelLabel, skillCategories } from '../data/skills';
import { pick, useLang } from '../i18n/LanguageContext';

const ease = [0.22, 1, 0.36, 1] as const;

const content = {
  vi: {
    eyebrow: 'Kỹ năng',
    title: ['Bộ kỹ năng & ', 'công nghệ'],
    desc: 'Chọn từng nhóm để xem chi tiết: tôi dùng công nghệ gì, ở mức độ nào và có thể làm được gì cho dự án của bạn.',
    tablist: 'Nhóm kỹ năng',
    canDo: 'Tôi có thể làm cho bạn',
  },
  en: {
    eyebrow: 'Skills',
    title: ['Skills & ', 'tech stack'],
    desc: 'Pick a category to see the details: which technologies I use, how deeply, and what I can build for your project.',
    tablist: 'Skill categories',
    canDo: 'What I can do for you',
  },
};

export default function Skills() {
  const { lang } = useLang();
  const t = content[lang];
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = skillCategories.find((c) => c.id === activeId) ?? skillCategories[0];
  const ActiveIcon = active.icon;

  return (
    <section id="skills" className="relative border-y border-slate-200 bg-slate-50 overflow-hidden py-20 md:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={
            <>
              {t.title[0]}
              <span className="text-brand-600">{t.title[1]}</span>
            </>
          }
          desc={t.desc}
        />

        <SkillLogos />

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          role="tablist"
          aria-label={t.tablist}
          className="no-scrollbar -mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:justify-center md:px-0"
        >
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                aria-controls="skills-panel"
                onClick={() => setActiveId(cat.id)}
                className={`relative flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-slate-200 text-slate-600 hover:border-slate-200 hover:text-slate-800'
                }`}
              >
                <Icon size={16} className="relative" />
                <span className="relative">{pick(cat.label, lang)}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Nội dung nhóm */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id="skills-panel"
            role="tabpanel"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease }}
            className="grid gap-6 lg:grid-cols-12"
          >
            {/* Tổng quan nhóm */}
            <div className="lg:col-span-4">
              <SpotlightCard className="h-full p-8">
                <div className="relative mb-6 inline-flex">
                  <motion.div
                    initial={{ rotate: -20, scale: 0.6 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                    className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"
                  >
                    <ActiveIcon size={30} />
                  </motion.div>
                </div>

                <h3 className="mb-3 text-2xl font-bold text-slate-900">{pick(active.label, lang)}</h3>
                <p className="mb-6 leading-relaxed text-slate-600">{pick(active.summary, lang)}</p>

                <div className="mb-4 flex items-center gap-2 text-sm font-medium text-brand-600">
                  <Sparkles size={14} />
                  {t.canDo}
                </div>
                <ul className="space-y-3">
                  {active.abilities.map((ability, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07, ease }}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      {pick(ability, lang)}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-200 pt-5 text-[11px] text-slate-500">
                  <span><span className="text-brand-700">●</span> 90+ {levelLabel(90, lang)}</span>
                  <span><span className="text-brand-400">●</span> 80+ {levelLabel(80, lang)}</span>
                  <span><span className="text-slate-600">●</span> {levelLabel(0, lang)}</span>
                </div>
              </SpotlightCard>
            </div>

            {/* Danh sách kỹ năng */}
            <div className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-8">
              {active.skills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.08 + i * 0.07, ease }}
                >
                  <SpotlightCard className="h-full p-6">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <h4 className="text-lg font-semibold text-slate-900">{pick(skill.name, lang)}</h4>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          skill.level >= 90
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : skill.level >= 80
                              ? 'border-brand-200 bg-brand-50 text-brand-700'
                              : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {levelLabel(skill.level, lang)}
                      </span>
                    </div>

                    <div className="mb-4 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1.1, delay: 0.25 + i * 0.07, ease }}
                          className="h-full rounded-full bg-brand-600"
                        />
                      </div>
                      <span className="w-9 text-right text-xs text-slate-600">{skill.level}%</span>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-slate-600">{pick(skill.desc, lang)}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {skill.points.map((p, pi) => (
                        <span
                          key={pi}
                          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-700 transition-colors group-hover:border-brand-200"
                        >
                          {pick(p, lang)}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
