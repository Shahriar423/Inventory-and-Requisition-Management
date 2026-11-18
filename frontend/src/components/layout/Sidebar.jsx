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
      <div className="relative flex items-center justify-center p-1 bg-white rounded-lg shadow-sm shrink-0">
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
        <div className="text-white font-head font-extrabold text-base tracking-tight leading-none">
          Primi<span className="text-[#E31E24]">tek</span> Group
        </div>
        <div className="text-violet-200/60 text-[10px] mt-1 font-medium">Inventory &amp; Requisition</div>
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
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 ${
          groupActive ? "text-white" : "text-violet-100/80 hover:text-white hover:bg-white/[0.06]"
        }`}
      >
        <span className="flex items-center gap-3">
          <Icon size={18} className={groupActive ? "text-white drop-shadow-[0_0_8px_rgba(196,160,255,0.9)]" : "text-violet-200/70"} />
          {group.group}
        </span>
        <span className="flex items-center gap-2">
          <ChevronDown size={14} className={`transition-transform duration-200 ${open ? "" : "-rotate-90"}`} />
        </span>
      </button>
      {open && (
        <div className="mt-1 ml-3 pl-4 border-l border-violet-300/15 space-y-0.5">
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
                    ? "bg-gradient-to-r from-violet-500/50 to-fuchsia-500/20 border border-white/15 text-white font-semibold shadow-[0_0_18px_-4px_rgba(168,85,247,0.8)]"
                    : "border border-transparent text-violet-200/65 hover:text-white hover:bg-white/[0.06]"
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
        style={{ width, background: "linear-gradient(165deg,#1b1040 0%,#120a2e 42%,#2b1670 100%)" }}
        className={`fixed inset-y-0 left-0 max-w-[85vw] overflow-hidden flex flex-col sidebar-scroll transition-transform duration-300 ease-in-out rounded-r-[28px] border-r-2 border-white/50 shadow-[0_0_0_1px_rgba(255,255,255,0.25),0_0_28px_4px_rgba(255,255,255,0.35),0_0_70px_8px_rgba(167,139,250,0.55),inset_0_0_36px_rgba(255,255,255,0.12),inset_-2px_0_14px_rgba(255,255,255,0.35)] ${
          isDesktop ? "z-30" : "z-50"
        } ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* soft neon glows */}
        <div className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full bg-violet-500/35 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 -right-24 h-72 w-72 rounded-full bg-fuchsia-600/25 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white/10 to-transparent" />
        <div className="pointer-events-none absolute -top-10 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" />

        <div className="relative px-5 py-4 flex items-center justify-between">
          <PrimitekSidebarLogo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            data-testid="sidebar-close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-violet-100/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* search */}
        <div className="relative px-4 pb-3">
          <div className="flex items-center gap-2.5 h-11 px-4 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-md focus-within:border-violet-300/60 focus-within:shadow-[0_0_0_3px_rgba(167,139,250,0.18)] transition">
            <Search size={16} className="text-white shrink-0" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search menu"
              aria-label="Search menu"
              data-testid="sidebar-search"
              className="w-full bg-transparent outline-none text-sm text-white placeholder:text-violet-200/50"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="text-violet-200/70 hover:text-white">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="relative mx-4 h-px bg-violet-300/15" />

        <nav className="relative flex-1 overflow-y-auto px-3 py-4 sidebar-scroll">
          {shown.map((g) => (
            <Group key={g.group} group={g} forceOpen={!!term} />
          ))}
          {term && shown.length === 0 && (
            <div className="px-3 py-6 text-center text-sm text-violet-200/50">No menu item matches &ldquo;{q}&rdquo;</div>
          )}
        </nav>

        {/* signed-in user */}
        <div className="relative mx-4 h-px bg-violet-300/15" />
        <div className="relative px-5 py-3.5 flex items-center gap-3">
          <Avatar user={user} size={36} />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white truncate">{user?.name}</div>
            <div className="text-[11px] text-violet-200/55 truncate">IRM v1.0</div>
          </div>
        </div>
      </aside>
    </>
  );
}