import { useTranslation } from 'react-i18next';

function Contact() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-8 text-gray-800">
          {t('contact')}
        </h2>

        <div className="max-w-2xl mx-auto space-y-6">
          <p className="text-2xl">
            <strong>{t('phone')}</strong>
          </p>

          <p className="text-2xl">
            <strong>{t('phone2')}</strong>
          </p>

          <p className="text-xl">
            <strong>{t('emailLabel')} </strong>
            <a
              href="mailto:autocentarboki@t-com.me"
              className="text-blue-600 underline"
            >
              autocentarboki@t-com.me
            </a>
          </p>

          {/* Working hours */}
          <div className="text-lg text-gray-700 space-y-2">
            <p>
              <strong>{t('workingHoursTitle')}</strong>
            </p>
            <p>{t('towingHours')}</p>
            <p>{t('serviceHours')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
