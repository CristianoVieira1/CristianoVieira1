import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '@/i18n/LanguageContext';
import { applySeo } from '@/seo/applySeo';
import { pageFor } from '@/seo/pages';

export default function Seo() {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    applySeo(pageFor(pathname, lang));
  }, [pathname, lang]);

  return null;
}
