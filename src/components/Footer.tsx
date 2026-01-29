import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="font-semibold text-white">EECP</span>
            </div>
            <p className="text-sm text-gray-400">{t('description')}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/new-here" className="hover:text-amber-500 transition-colors">
                  {tNav('newHere')}
                </Link>
              </li>
              <li>
                <Link href="/ministries" className="hover:text-amber-500 transition-colors">
                  {tNav('ministries')}
                </Link>
              </li>
              <li>
                <Link href="/watch" className="hover:text-amber-500 transition-colors">
                  {tNav('watch')}
                </Link>
              </li>
              <li>
                <Link href="/give" className="hover:text-amber-500 transition-colors">
                  {tNav('give')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('serviceTimesTitle')}</h3>
            <p className="text-sm text-gray-400">{t('sundayService')}</p>
            <p className="text-sm text-gray-400 mt-2">{tCommon('address')}</p>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('connectTitle')}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${tCommon('email')}`}
                  className="hover:text-amber-500 transition-colors"
                >
                  {tCommon('email')}
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@eecpethiopianevangelicalch9879"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-500 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  {t('followYoutube')}
                </a>
              </li>
              <li>
                <a
                  href="https://give.tithe.ly/my-church"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-500 transition-colors"
                >
                  {tNav('give')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {currentYear} {t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
