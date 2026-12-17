import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, ClipboardList, Boxes, ShoppingCart, Handshake,
  UserCheck, Building2, ChevronDown, Package, X, FileBarChart, Search,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Avatar from "@/components/Avatar";

const ICONS = { LayoutDashboard, ClipboardList, Boxes, ShoppingCart, Handshake, UserCheck, Building2, FileBarChart };

// Primitek Vector Logo Component
function PrimitekSidebarLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex items-center justify-center p-1 bg-white rounded-lg border border-violet-200 shadow-[0_2px_10px_-2px_rgba(139,92,246,0.45)] shrink-0">
        <svg width="26" height="26" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 5 L90 28 L90 72 L50 95 L10 72 L10 28 Z" stroke="#000000" strokeWidth="8" fill="none" />
          <path d="M50 12 L83 31 L83 69 L50 88 L17 69 L17 31 Z" stroke="#000000" strokeWidth="4" fill="none" />
          <circle cx="38" cy="38" r="7" fill="#000000" />
          <circle cx="38" cy="53" r="7" fill="#000000" />
          <circle cx="38" cy="68" r="7" fill="#000000" />
          <path d="M48 30 C 65 30, 68 50, 48 55 Z" fill="#E31E24" />
        </svg>
      </div>
      <div>
        <div className="text-[#1a0845] font-head font-extrabold text-base tracking-tight leading-none">
          Primi<span className="text-[#E31E24]">tek</span> Group
        </div>
        <div className="text-violet-700 text-[10px] mt-1 font-semibold">Inventory &amp; Requisition</div>
      </div>
    </div>
  );
}

function Group({ group, forceOpen = false }) {
  const location = useLocation();
  const Icon = ICONS[group.icon] || Package;
  const groupActive = group.items.some((it) => location.pathname === it.path);
  const [openState, setOpen] = useState(true);
  const open = forceOpen || openState;

  return (
    <div className="mb-1">
      <button
        data-testid={`sidebar-group-${group.group.toLowerCase()}`}
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-bold transition-colors duration-150 ${
          groupActive ? "text-[#1a0845]" : "text-[#25104f] hover:text-[#1a0845] hover:bg-violet-600/10"
        }`}
      >
        <span className="flex items-center gap-3">
          <Icon size={18} className={groupActive ? "text-violet-700 drop-shadow-[0_0_8px_rgba(124,58,237,0.7)]" : "text-violet-600"} />
          {group.group}
        </span>
        <span className="flex items-center gap-2">
          <ChevronDown size={14} className={`transition-transform duration-200 ${open ? "" : "-rotate-90"}`} />
        </span>
      </button>
      {open && (
        <div className="mt-1 ml-3 pl-4 border-l-2 border-violet-500/30 space-y-0.5">
          {group.items.map((it) => (
            <NavLink
              key={it.key}
              to={it.path}
              // "/handover" must not stay highlighted on "/handover/records": exact match when a sibling lives below it
              end={group.items.some((o) => o.path !== it.path && o.path.startsWith(`${it.path}/`))}
              data-testid={`sidebar-link-${it.key}`}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm transition-colors duration-150 ${
                  isActive
                    ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 border border-white/60 text-white font-semibold shadow-[0_6px_20px_-4px_rgba(139,92,246,0.7),0_0_16px_rgba(167,139,250,0.55)]"
                    : "border border-transparent font-semibold text-[#2a1260] hover:text-[#1a0845] hover:bg-violet-600/10"
                }`
              }
            >
              {it.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ open = false, onClose = () => {}, isDesktop = true, width = 280 }) {
  const { menu, user } = useAuth();
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  // The search box filters menu items by name; groups with no match are hidden while searching.
  const shown = term
    ? menu.map((g) => ({ ...g, items: g.items.filter((it) => it.label.toLowerCase().includes(term)) })).filter((g) => g.items.length)
    : menu;
  return (
    <>
      {/* Backdrop — PHONES ONLY (drawer mode). On desktop / tablet there is no overlay,
          tint or blur: the page stays sharp and fully interactive. */}
      {!isDesktop && (
        <div
          onClick={onClose}
          aria-hidden="true"
          data-testid="sidebar-backdrop"
          className={`fixed inset-0 z-40 bg-slate-900/50 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />
      )}

      {/* Pinned sidebar (desktop / tablet) or slide-over drawer (phones) */}
      <aside
        id="app-sidebar"
        aria-hidden={!open}
        data-testid="sidebar"
        style={{ width, background: "linear-gradient(165deg,#efe6ff 0%,#dccffb 45%,#c8b4f3 100%)" }}
        className={`fixed inset-y-0 left-0 max-w-[85vw] overflow-hidden flex flex-col sidebar-scroll transition-transform duration-300 ease-in-out rounded-r-[28px] border-r border-white shadow-[0_0_0_1px_rgba(196,181,253,0.6),0_0_30px_2px_rgba(167,139,250,0.5),0_0_70px_6px_rgba(192,132,252,0.35),inset_0_0_30px_rgba(255,255,255,0.85)] ${
          isDesktop ? "z-30" : "z-50"
        } ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* soft neon glows */}
        <div className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full bg-violet-400/35 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 -right-24 h-72 w-72 rounded-full bg-fuchsia-400/30 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-violet-300 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-violet-300/20 to-transparent" />
        <div className="pointer-events-none absolute -top-10 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

        <div className="relative px-5 py-4 flex items-center justify-between">
          <PrimitekSidebarLogo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            data-testid="sidebar-close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-violet-700 hover:text-violet-900 hover:bg-violet-600/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* search */}
        <div className="relative px-4 pb-3">
          <div className="flex items-center gap-2.5 h-11 px-4 rounded-full bg-white/75 border border-violet-400/60 backdrop-blur-md shadow-[inset_0_1px_3px_rgba(139,92,246,0.12)] focus-within:border-violet-500/70 focus-within:shadow-[0_0_0_3px_rgba(167,139,250,0.28)] transition">
            <Search size={16} className="text-violet-700 shrink-0" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search menu"
              aria-label="Search menu"
              data-testid="sidebar-search"
              className="w-full bg-transparent outline-none text-sm font-medium text-[#1a0845] placeholder:text-violet-600/80"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="text-violet-400 hover:text-violet-700">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="relative mx-4 h-px bg-violet-500/30" />

        <nav className="relative flex-1 overflow-y-auto px-3 py-4 sidebar-scroll">
          {shown.map((g) => (
            <Group key={g.group} group={g} forceOpen={!!term} />
          ))}
          {term && shown.length === 0 && (
            <div className="px-3 py-6 text-center text-sm text-violet-500/60">No menu item matches &ldquo;{q}&rdquo;</div>
          )}
        </nav>

        {/* signed-in user */}
        <div className="relative mx-4 h-px bg-violet-500/30" />
        <div className="relative px-5 py-3.5 flex items-center gap-3">
          <Avatar user={user} size={36} />
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#1a0845] truncate">{user?.name}</div>
            <div className="text-[11px] font-medium text-violet-700 truncate">IRM v1.0</div>
          </div>
        </div>
      </aside>
    </>
  );
}