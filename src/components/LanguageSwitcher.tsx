'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { localeNames, type Locale } from '@/i18n/config';

export default function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: Locale) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      {Object.entries(localeNames).map(([code, name], index) => (
        <span key={code} className="flex items-center">
          {index > 0 && <span className="text-gray-400 mx-2">|</span>}
          <button
            onClick={() => switchLocale(code as Locale)}
            className={`transition-colors ${
              locale === code
                ? 'text-amber-600 font-semibold'
                : 'text-gray-600 hover:text-amber-600'
            }`}
          >
            {name}
          </button>
        </span>
      ))}
    </div>
  );
}
