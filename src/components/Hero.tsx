'use client';

import { useTranslations } from 'next-intl';
import { Wrench, Shield, Clock, Award } from 'lucide-react';

export default function Hero() {
  const t = useTranslations('hero');

  const features = [
    { icon: Wrench, text: 'Profesjonalny serwis' },
    { icon: Shield, text: 'Gwarancja jakości' },
    { icon: Clock, text: 'Szybka realizacja' },
    { icon: Award, text: 'Lat doświadczenia' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background-light to-background" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container-custom relative z-10 pt-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fadeIn">
            <span className="gradient-text">{t('title')}</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-white font-semibold mb-6 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            {t('subtitle')}
          </p>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-2xl mx-auto animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            {t('description')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            <a href="#contact" className="btn-primary text-lg">
              {t('cta')}
            </a>
            <a href="#services" className="btn-secondary text-lg">
              {t('learnMore')}
            </a>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-background-card/50 backdrop-blur-sm"
              >
                <feature.icon className="w-8 h-8 text-primary" />
                <span className="text-sm text-text-secondary">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
