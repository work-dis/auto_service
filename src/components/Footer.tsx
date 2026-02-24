'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');
  const tContact = useTranslations('contact');
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-light border-t border-white/10">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <Link href={`/${locale}`} className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold gradient-text">AG</span>
              <span className="text-lg font-semibold text-white">
                Auto Serwis
              </span>
            </Link>
            <p className="text-text-secondary text-sm">
              Andrzej Golański AG Auto Serwis - profesjonalny warsztat samochodowy w Olsztynie.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">{tContact('title')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-text-secondary text-sm">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>ul. Mstowska 50, 42-256 Olsztyn</span>
              </li>
              <li className="flex items-center gap-3 text-text-secondary text-sm">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+48609901945" className="hover:text-white transition-colors">
                  609 901 945
                </a>
              </li>
              <li className="flex items-center gap-3 text-text-secondary text-sm">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:kontakt@agautoserwis.pl" className="hover:text-white transition-colors">
                  kontakt@agautoserwis.pl
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold mb-4">{tContact('info.hours')}</h3>
            <p className="text-text-secondary text-sm">{tContact('info.hoursValue')}</p>
            <p className="text-text-secondary text-sm mt-2">NIP: 5771324453</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm">
            © {currentYear} AG Auto Serwis. {t('rights')}.
          </p>
          <div className="flex gap-6">
            <Link href={`/${locale}/privacy`} className="text-text-muted hover:text-white text-sm transition-colors">
              {t('privacy')}
            </Link>
            <Link href={`/${locale}/terms`} className="text-text-muted hover:text-white text-sm transition-colors">
              {t('terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
