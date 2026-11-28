import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FileText,
  Newspaper,
  ShoppingBag,
  FolderTree,
  Languages,
  Image,
  LayoutTemplate,
  Layers,
  ExternalLink,
} from 'lucide-react';
import { useUIStore } from '@/store';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/db';
import type { LucideIcon } from 'lucide-react';
import type { Locale } from '@/types';

const navItems: { icon: LucideIcon; label: string; to: string }[] = [
  { icon: FileText, label: 'Страницы', to: '/admin/pages' },
  { icon: Newspaper, label: 'Новости и статьи', to: '/admin/posts' },
  { icon: ShoppingBag, label: 'Товары', to: '/admin/products' },
  { icon: FolderTree, label: 'Категории', to: '/admin/categories' },
  { icon: Languages, label: 'Словарь фраз', to: '/admin/dictionary' },
  { icon: Image, label: 'Медиафайлы', to: '/admin/media' },
  { icon: LayoutTemplate, label: 'Шаблоны', to: '/admin/templates' },
];

const locales: { id: Locale; label: string }[] = [
  { id: 'ru', label: 'RU' },
  { id: 'uz', label: 'UZ' },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const activeLocale = useUIStore((s) => s.activeLocale);
  const setActiveLocale = useUIStore((s) => s.setActiveLocale);
  const homePage = useLiveQuery(
    () => db.pages.filter((p) => p.isHomePage).first() || db.pages.toCollection().first(),
    []
  );

  return (
    <div className="flex h-screen font-sans bg-canvas text-zinc-950 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[220px] bg-white border-r border-zinc-200 flex flex-col justify-between shrink-0 select-none">
        <div>
          {/* Logo */}
          <div className="px-5 h-12 flex items-center justify-between border-b border-zinc-200">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white font-mono text-[11px] font-bold">
                S
              </div>
              <span className="text-[13px] font-semibold tracking-tight">Static CMS</span>
            </div>
            <span className="mono text-[10px] text-zinc-400 bg-zinc-100 px-1.5 py-0.5 rounded">
              v1.0
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="py-2.5">
            {navItems.map(({ icon: Icon, label, to }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-5 py-2 text-[13px] transition ${
                    isActive
                      ? 'text-black bg-zinc-100/70 font-semibold border-r-2 border-black -mr-px'
                      : 'text-zinc-500 hover:text-black hover:bg-zinc-50'
                  }`
                }
              >
                <Icon size={15} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-zinc-200 space-y-3 bg-white">
          {/* Quick open UX/UI Site */}
          <NavLink
            to="/"
            className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold bg-violet-600 text-white rounded hover:bg-violet-700 transition cursor-pointer shadow-xs"
          >
            <ExternalLink size={13} />
            <span>Сайт UX/UI (4 блока)</span>
          </NavLink>

          {/* Quick open Builder button */}
          {homePage && (
            <button
              type="button"
              onClick={() => navigate(`/builder/${homePage.id}`)}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium bg-zinc-900 text-white rounded hover:bg-black transition cursor-pointer"
            >
              <Layers size={13} />
              <span>Конструктор сайта</span>
            </button>
          )}

          {/* Language Switcher */}
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium mb-1.5 px-0.5">
              Язык админки / контента
            </div>
            <div className="flex bg-zinc-100 p-0.5 rounded border border-zinc-200/80">
              {locales.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveLocale(loc.id)}
                  className={`flex-1 py-1 text-[11px] font-semibold tracking-wider rounded transition cursor-pointer ${
                    activeLocale === loc.id
                      ? 'bg-white text-black shadow-xs'
                      : 'text-zinc-500 hover:text-black'
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-[#F4F4F5] overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
