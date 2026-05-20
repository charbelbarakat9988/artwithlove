'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  Package,
  Grid,
  ShoppingBag,
  Paintbrush,
  MessageSquare,
  Settings,
  LogOut,
} from 'lucide-react';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: Grid },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/custom-orders', label: 'Custom Orders', icon: Paintbrush },
  { href: '/admin/settings#testimonials', label: 'Testimonials', icon: MessageSquare },
  { href: '/admin/settings', label: 'Homepage', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 flex flex-col z-40 shadow-soft">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-rose flex items-center justify-center">
            <span className="text-white text-xs font-bold font-display">A</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-dark font-display leading-tight">
              Art with Love
            </p>
            <p className="text-xs text-brand-muted">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-0.5 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/admin/settings'
                ? pathname === '/admin/settings'
                : pathname.startsWith(item.href.split('#')[0]);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-brand-pale text-brand-rose border-r-2 border-brand-rose -mr-3 pr-3 rounded-r-none'
                      : 'text-brand-dark hover:bg-gray-50 hover:text-brand-rose'
                  }`}
                >
                  <Icon
                    size={17}
                    className={isActive ? 'text-brand-rose' : 'text-brand-muted'}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Sign Out */}
      <div className="px-3 py-4 border-t border-gray-100">
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-brand-muted hover:bg-red-50 hover:text-red-500 transition-colors duration-150"
        >
          <LogOut size={17} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
