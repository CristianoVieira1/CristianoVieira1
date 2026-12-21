import { useMemo } from 'react';
import { projects as source } from '@/data/projects';
import { pick, useLang } from '@/i18n/LanguageContext';

export const useGetProjects = () => {
  const { lang } = useLang();

  const projects = useMemo(
    () =>
      source.map(project => ({
        ...project,
        description: pick(lang, project.description),
        longDescription: pick(lang, project.longDescription),
        imageAlt: pick(lang, project.imageAlt),
        features: (project.features || []).map(feature => pick(lang, feature)),
      })),
    [lang]
  );

  return { projects, loading: false, error: null };
};

export default useGetProjects;
