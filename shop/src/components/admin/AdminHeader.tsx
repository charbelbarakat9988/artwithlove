'use client';

import { useSession } from 'next-auth/react';
import { ChevronRight } from 'lucide-react';

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
}

export default function AdminHeader({ title, subtitle }: AdminHeaderProps) {
  const { data: session } = useSession();

  return (
    <header className="bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between">
      <div>
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-brand-muted mb-1">
          <span>Admin</span>
          <ChevronRight size={12} />
          <span className="text-brand-dark">{title}</span>
        </div>
        {/* Title */}
        <h1 className="text-xl font-semibold text-brand-dark font-display">{title}</h1>
        {subtitle && (
          <p className="text-sm text-brand-muted mt-0.5">{subtitle}</p>
        )}
      </div>

      {/* User badge */}
      {session?.user && (
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-brand-dark">{session.user.name}</p>
            <p className="text-xs text-brand-muted capitalize">
              {session.user.role?.toLowerCase().replace('_', ' ')}
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-brand-blush flex items-center justify-center">
            <span className="text-brand-rose text-sm font-semibold font-display">
              {session.user.name?.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
