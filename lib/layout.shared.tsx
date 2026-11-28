import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-bold tracking-tight">
          <span className="size-2.5 rounded-full bg-emerald-500" />
          {appName}
        </span>
      ),
    },
    links: [
      {
        text: 'Documentación',
        url: '/docs',
      },
      {
        text: 'Empresas',
        url: '/docs/empresas',
      },
      {
        text: 'Open Source',
        url: '/docs/open-source',
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
