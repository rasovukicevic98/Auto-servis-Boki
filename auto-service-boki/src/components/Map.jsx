import { useTranslation } from 'react-i18next';

function Map() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-800">
          {t('location')}
        </h2>

        {/* Mobile-First Embedded Map */}
        <div
          style={{
            width: '90vw',
            maxWidth: '390px',
            margin: '0 auto 40px',
            borderRadius: '18px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
            cursor: 'pointer',
          }}
        >
          <iframe
            title="Auto Servis Boki - Lokacija"
            width="100%"
            height="300"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=42.83359,19.514512&z=16&output=embed"
          ></iframe>
        </div>

        {/* Optional caption - add to translations if you want */}
        <p
          style={{
            textAlign: 'center',
            fontSize: '0.95rem',
            opacity: 0.85,
            fontStyle: 'italic',
            marginTop: '-20px',
          }}
        >
          Dodirnite mapu za navigaciju
        </p>
      </div>
    </section>
  );
}

export default Map;