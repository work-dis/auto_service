'use client';

import { useTranslations } from 'next-intl';
import { 
  Car, 
  Settings, 
  ShieldCheck, 
  Wrench, 
  Truck,
  Gauge 
} from 'lucide-react';

export default function Services() {
  const t = useTranslations('services');

  const services = [
    {
      key: 'station',
      icon: Gauge,
      color: 'from-orange-500 to-red-500',
    },
    {
      key: 'mechanical',
      icon: Settings,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      key: 'warranty',
      icon: ShieldCheck,
      color: 'from-green-500 to-emerald-500',
    },
    {
      key: 'postWarranty',
      icon: Wrench,
      color: 'from-purple-500 to-pink-500',
    },
    {
      key: 'cars',
      icon: Car,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      key: 'trucks',
      icon: Truck,
      color: 'from-red-500 to-rose-500',
    },
  ];

  return (
    <section id="services" className="section bg-background-light">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('title')}
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.key}
              className="group relative bg-background-card rounded-xl p-6 overflow-hidden transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl"
            >
              {/* Gradient overlay on hover */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />

              {/* Icon */}
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${service.color} mb-4`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {t(`items.${service.key}.title`)}
              </h3>

              {/* Description */}
              <p className="text-text-secondary">
                {t(`items.${service.key}.description`)}
              </p>

              {/* Decorative corner */}
              <div className={`absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br ${service.color} opacity-20 rounded-full blur-xl group-hover:opacity-40 transition-opacity`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
