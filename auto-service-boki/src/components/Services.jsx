import { useTranslation } from 'react-i18next';
import { 
  FaTruckPickup, 
  FaTools, 
  FaWrench, 
  FaCar, 
  FaSnowflake, 
  FaOilCan, 
  FaShieldAlt,
  FaCogs 
} from 'react-icons/fa';

function Services() {
  const { t } = useTranslation();

  const servicesList = [
    { icon: FaTruckPickup, key: 'serviceTowing' },
    { icon: FaTools, key: 'serviceVulkanizer' },
    { icon: FaCar, key: 'serviceDiagnostics' },
    { icon: FaWrench, key: 'serviceTire' },
    { icon: FaSnowflake, key: 'serviceAC' },
    { icon: FaOilCan, key: 'serviceOil' },
    { icon: FaShieldAlt, key: 'serviceBrakes' },
    { icon: FaCogs, key: 'serviceMajor' },
    { icon: FaTools, key: 'serviceMinor' },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          {t('services')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <service.icon className="text-6xl text-red-600 mx-auto mb-6" />
              <p className="text-xl font-semibold text-gray-700">
                {t(service.key)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;