import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function NewHerePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <NewHereContent />;
}

function NewHereContent() {
  const t = useTranslations('newHere');
  const tCommon = useTranslations('common');

  const expectItems = [
    { key: 'parking', icon: '🚗' },
    { key: 'welcome', icon: '👋' },
    { key: 'service', icon: '🌍' },
    { key: 'kids', icon: '👨‍👩‍👧‍👦' },
    { key: 'duration', icon: '⏰' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 via-white to-amber-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t('title')}
            </h1>
            <p className="text-xl text-amber-700 font-medium mb-6">
              {t('subtitle')}
            </p>
            <p className="text-lg text-gray-600">{t('intro')}</p>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {t('expectTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {expectItems.map((item) => (
              <div
                key={item.key}
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl"
              >
                <span className="text-2xl">{item.icon}</span>
                <p className="text-gray-700">{t(`expectItems.${item.key}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Bring */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('bringTitle')}
            </h2>
            <p className="text-lg text-gray-600">{t('bringText')}</p>
          </div>
        </div>
      </section>

      {/* Service Info Card */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto bg-amber-50 rounded-2xl p-8 lg:p-12 border border-amber-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Sunday Worship Service
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">10:00 AM - 12:30 PM</p>
                  <p className="text-sm text-gray-500">Every Sunday</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{tCommon('address')}</p>
                  <a
                    href="https://maps.google.com/?q=822+Lincoln+Ave,+Prospect+Park,+PA+19076"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-amber-600 hover:text-amber-700"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Questions CTA */}
      <section className="py-16 lg:py-24 bg-amber-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('questionsTitle')}
            </h2>
            <p className="text-lg text-amber-100 mb-8">{t('questionsText')}</p>
            <Link
              href="/connect"
              className="inline-block bg-white text-amber-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-50 transition-colors"
            >
              {t('contactUs')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
