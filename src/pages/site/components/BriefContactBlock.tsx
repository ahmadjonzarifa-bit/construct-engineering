import { useState } from 'react';
import {
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  Mail,
  SendHorizontal,
  ArrowUp,
  Check,
} from 'lucide-react';
import type { BriefState } from '../types';

interface BriefContactBlockProps {
  initialNotes?: string;
}

export function BriefContactBlock({ initialNotes = '' }: BriefContactBlockProps) {
  const [formState, setFormState] = useState<BriefState>({
    projectType: 'Мобильное приложение (iOS / Android)',
    scope: 'Полный цикл: UX Исследования + High-Fi UI + Прототип',
    timeline: 'Стандартный запуск (4-6 недель)',
    addons: ['Интерактивные micro-interactions и кликабельный прототип'],
    name: '',
    contact: '',
    details: initialNotes,
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectTypes = [
    { label: 'Мобильное приложение (iOS / Android)', basePrice: 2400, baseDays: 25 },
    { label: 'Web SaaS & Платформа', basePrice: 2800, baseDays: 30 },
    { label: 'High-Conversion Landing Page', basePrice: 1200, baseDays: 14 },
    { label: 'Комплексная Дизайн-система', basePrice: 2000, baseDays: 20 },
  ];

  const scopes = [
    { label: 'UX Исследования + Wireframes', multiplier: 0.6 },
    { label: 'Полный цикл: UX Исследования + High-Fi UI + Прототип', multiplier: 1.0 },
    { label: 'Редизайн существующего продукта (UX аудит)', multiplier: 0.8 },
    { label: 'UI Kit & Дизайн-токены под ключ', multiplier: 0.7 },
  ];

  const timelines = [
    { label: 'Экспресс-спринт (2-3 недели)', speedFee: 1.25 },
    { label: 'Стандартный запуск (4-6 недель)', speedFee: 1.0 },
    { label: 'Комплексный enterprise (2-3 месяца)', speedFee: 0.95 },
  ];

  const addonOptions = [
    { label: 'Интерактивные micro-interactions и кликабельный прототип', price: 350 },
    { label: 'Дизайн-токены и подготовка к верстке (Tailwind ready)', price: 300 },
    { label: 'Usability-тестирование с 10 респондентами', price: 450 },
    { label: 'Авторский надзор за версткой разработчиков', price: 400 },
  ];

  // Dynamic estimate calculation
  const currentBase = projectTypes.find((p) => p.label === formState.projectType) || projectTypes[0];
  const currentScope = scopes.find((s) => s.label === formState.scope) || scopes[1];
  const currentTimeline = timelines.find((t) => t.label === formState.timeline) || timelines[1];
  const addonsTotal = formState.addons.reduce((acc, curr) => {
    const item = addonOptions.find((a) => a.label === curr);
    return acc + (item ? item.price : 0);
  }, 0);

  const estimatedPrice = Math.round(
    currentBase.basePrice * currentScope.multiplier * currentTimeline.speedFee + addonsTotal
  );

  const toggleAddon = (addon: string) => {
    setFormState((prev) => ({
      ...prev,
      addons: prev.addons.includes(addon)
        ? prev.addons.filter((a) => a !== addon)
        : [...prev.addons, addon],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.contact.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="brief-block" className="py-24 bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-emerald-400 font-semibold">БЛОК 04</span>
            <span className="text-zinc-600">/</span>
            <span>ИНТЕРАКТИВНЫЙ БРИФ & КАЛЬКУЛЯТОР</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white max-w-3xl">
            Сконфигурируйте требования и получите{' '}
            <span className="text-emerald-400">
              точную оценку проекта
            </span>
          </h2>

          <p className="text-zinc-400 text-base max-w-2xl">
            Выберите параметры продукта. Калькулятор автоматически сформирует смету и
            состав дизайн-пакета.
          </p>
        </div>

        {/* Calculator & Brief Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Interactive Calculator (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-zinc-900/70 border border-zinc-800 p-6 sm:p-8 space-y-7">
            {/* Step 1: Project Type */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-zinc-800 text-zinc-300 flex items-center justify-center text-[10px] font-bold">
                    1
                  </span>
                  <span>Тип цифрового продукта:</span>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {projectTypes.map((type) => (
                  <button
                    key={type.label}
                    type="button"
                    onClick={() => setFormState({ ...formState, projectType: type.label })}
                    className={`p-3 rounded-xl text-left text-xs font-medium border transition-all cursor-pointer ${
                      formState.projectType === type.label
                        ? 'bg-violet-950/70 border-violet-500/80 text-white shadow-md shadow-violet-900/30 ring-1 ring-violet-500/50'
                        : 'bg-zinc-950/70 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    }`}
                  >
                    <div className="font-semibold">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Scope */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-zinc-800 text-zinc-300 flex items-center justify-center text-[10px] font-bold">
                    2
                  </span>
                  <span>Глубина UX/UI проработки:</span>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {scopes.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setFormState({ ...formState, scope: s.label })}
                    className={`p-3 rounded-xl text-left text-xs font-medium border transition-all cursor-pointer ${
                      formState.scope === s.label
                        ? 'bg-cyan-950/70 border-cyan-500/80 text-white shadow-md shadow-cyan-900/30 ring-1 ring-cyan-500/50'
                        : 'bg-zinc-950/70 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    }`}
                  >
                    <div>{s.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Timeline */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-zinc-800 text-zinc-300 flex items-center justify-center text-[10px] font-bold">
                    3
                  </span>
                  <span>Желаемые сроки:</span>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {timelines.map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => setFormState({ ...formState, timeline: t.label })}
                    className={`p-3 rounded-xl text-left text-xs font-medium border transition-all cursor-pointer ${
                      formState.timeline === t.label
                        ? 'bg-emerald-950/70 border-emerald-500/80 text-white shadow-md shadow-emerald-900/30 ring-1 ring-emerald-500/50'
                        : 'bg-zinc-950/70 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    }`}
                  >
                    <div>{t.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Addon Features */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-zinc-800 text-zinc-300 flex items-center justify-center text-[10px] font-bold">
                    4
                  </span>
                  <span>Дополнительные опции:</span>
                </span>
              </div>
              <div className="space-y-2">
                {addonOptions.map((addon) => {
                  const isChecked = formState.addons.includes(addon.label);
                  return (
                    <button
                      key={addon.label}
                      type="button"
                      onClick={() => toggleAddon(addon.label)}
                      className={`w-full p-2.5 rounded-xl text-left text-xs flex items-center justify-between border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-zinc-950 border-violet-500/60 text-white'
                          : 'bg-zinc-950/50 border-zinc-800 text-zinc-400 hover:text-zinc-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center text-xs transition ${
                            isChecked ? 'bg-violet-600 text-white' : 'border border-zinc-700'
                          }`}
                        >
                          {isChecked && <Check size={12} />}
                        </div>
                        <span>{addon.label}</span>
                      </div>
                      <span className="font-mono text-violet-400 text-[11px]">
                        +${addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Estimate & Brief Form (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Live Estimation Card */}
            <div className="rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
                <span>ПРЕДВАРИТЕЛЬНЫЙ РАСЧЕТ</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live Sync
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl sm:text-4xl font-black font-mono text-white">
                  ${estimatedPrice.toLocaleString()}
                </span>
                <span className="text-xs text-zinc-400 font-mono">
                  / ~{(estimatedPrice * 12800).toLocaleString()} сум
                </span>
              </div>

              <div className="space-y-2 py-3 border-y border-zinc-800 text-xs text-zinc-300">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Формат:</span>
                  <span className="font-semibold text-right max-w-[200px] truncate">
                    {formState.projectType}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Сроки:</span>
                  <span className="font-mono text-cyan-400">{formState.timeline}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Активных опций:</span>
                  <span className="font-mono text-violet-400">
                    {formState.addons.length} выбрано
                  </span>
                </div>
              </div>

              <div className="pt-3 flex items-center gap-2 text-[11px] text-zinc-400">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>Фиксированный договор, передача авторских прав и исходников Figma</span>
              </div>
            </div>

            {/* Contact / Send Brief Form */}
            <div className="rounded-3xl bg-zinc-900/70 border border-zinc-800 p-6 flex-1 flex flex-col justify-between">
              {submitted ? (
                <div className="p-6 text-center space-y-4 my-auto animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Бриф успешно сформирован!</h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Спасибо, {formState.name}! Мы изучим детали конфигурации и свяжемся с вами
                    в течение 30 минут для проведения UX-сессии.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition cursor-pointer"
                  >
                    Сформировать новый бриф
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Sparkles size={14} className="text-violet-400" />
                      <span>Отправить бриф в студию</span>
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-500">Fast Response</span>
                  </div>

                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Ваше имя или компания *"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full h-10 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 text-xs text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Telegram (@username) или Email *"
                      value={formState.contact}
                      onChange={(e) => setFormState({ ...formState, contact: e.target.value })}
                      className="w-full h-10 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 text-xs text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none transition font-mono"
                    />
                  </div>

                  <div>
                    <textarea
                      rows={3}
                      placeholder="Коротко о задаче или ссылка на текущий продукт..."
                      value={formState.details}
                      onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl font-semibold text-xs bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:opacity-95 text-white shadow-lg shadow-violet-600/25 flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <SendHorizontal size={14} />
                        <span>Отправить бриф на рассмотрение</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Studio Direct Contacts & Social Strip */}
        <div className="mt-16 pt-12 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-violet-500/50 transition flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-violet-950/60 text-violet-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Send size={18} />
            </div>
            <div>
              <div className="text-xs font-semibold text-white group-hover:text-violet-300 transition-colors">
                Telegram Direct
              </div>
              <div className="text-[11px] font-mono text-zinc-400">@nexus_uxui</div>
            </div>
          </a>

          <a
            href="mailto:hello@nexus-design.studio"
            className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-cyan-500/50 transition flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-950/60 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail size={18} />
            </div>
            <div>
              <div className="text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors">
                Email Studio
              </div>
              <div className="text-[11px] font-mono text-zinc-400">hello@nexus-design.studio</div>
            </div>
          </a>

          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-950/60 text-indigo-400 flex items-center justify-center">
              <Clock size={18} />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Время ответа</div>
              <div className="text-[11px] font-mono text-zinc-400">До 30 минут (Пн-Сб)</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/60 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Статус студии</div>
              <div className="text-[11px] font-mono text-emerald-400">Бронирование на Q2 2026</div>
            </div>
          </div>
        </div>

        {/* Swiss Clean UX/UI Footer */}
        <footer className="mt-16 pt-8 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gradient-to-tr from-violet-600 to-cyan-400 rounded-md flex items-center justify-center text-white font-mono text-[9px] font-black">
              UX
            </div>
            <span className="font-semibold text-zinc-300">NEXUS STUDIO · UX/UI 4-BLOCK SYSTEM</span>
            <span className="font-mono text-zinc-600">© 2026</span>
          </div>

          <div className="flex items-center gap-4 text-zinc-400 text-xs">
            <span>Figma Design Tokens</span>
            <span>•</span>
            <span>React + Tailwind CSS</span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-zinc-300 hover:text-white transition cursor-pointer"
            >
              <span>Наверх</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
