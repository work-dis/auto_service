'use client';

import { useTranslations } from 'next-intl';
import { CheckCircle, Users, Clock, ThumbsUp } from 'lucide-react';

export default function About() {
  const t = useTranslations('about');

  const stats = [
    { value: '15+', label: t('experience') },
    { value: '1000+', label: t('satisfiedClients') },
    { value: '100%', label: 'Zadowolenia' },
  ];

  const values = [
    { key: 'professionalism', icon: Users },
    { key: 'quality', icon: CheckCircle },
    { key: 'fairPrice', icon: ThumbsUp },
    { key: 'warranty', icon: Clock },
  ];

  return (
    <section id="about" className="section">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t('title')}
            </h2>
            <p className="text-xl text-primary font-semibold mb-6">
              {t('subtitle')}
            </p>
            <p className="text-text-secondary mb-8 leading-relaxed">
              {t('description')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-background-card rounded-lg"
                >
                  <div className="text-2xl md:text-3xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Owner Info */}
            <div className="flex items-center gap-4 p-4 bg-background-card rounded-lg">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-white">
                AG
              </div>
              <div>
                <div className="text-white font-semibold">Andrzej Golański</div>
                <div className="text-text-secondary text-sm">{t('owner')}</div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="bg-background-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-white mb-6">
              {t('values.title')}
            </h3>
            <div className="space-y-4">
              {values.map((value) => (
                <div
                  key={value.key}
                  className="flex items-start gap-4 p-4 rounded-lg bg-background-light hover:bg-background transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <value.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">
                      {t(`values.items.${value.key}.title`)}
                    </h4>
                    <p className="text-text-secondary text-sm">
                      {t(`values.items.${value.key}.description`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
