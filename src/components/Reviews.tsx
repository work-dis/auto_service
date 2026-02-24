'use client';

import { useTranslations } from 'next-intl';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const t = useTranslations('reviews');

  const reviews = [
    {
      author: 'Jan Kowalski',
      text: 'Świetny warsztat! Szybka diagnoza i profesjonalna naprawa. Polecam każdemu.',
      rating: 5,
      date: '2024-01-15',
    },
    {
      author: 'Anna Nowak',
      text: 'Uczciwi mechanicy, dobre ceny. Naprawili moje auto szybko i solidnie.',
      rating: 5,
      date: '2024-02-20',
    },
    {
      author: 'Piotr Wiśniewski',
      text: 'Najlepszy warsztat w okolicy. Profesjonalne podejście do klienta.',
      rating: 5,
      date: '2024-03-10',
    },
  ];

  return (
    <section id="reviews" className="section bg-background-light">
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

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="relative bg-background-card rounded-xl p-6 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < review.rating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-text-secondary mb-4 italic">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-semibold">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-medium">{review.author}</div>
                    <div className="text-text-muted text-sm">{review.date}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Link */}
        <div className="text-center mt-8">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
          >
            <span>{t('readMore')}</span>
            <span className="font-semibold">Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
