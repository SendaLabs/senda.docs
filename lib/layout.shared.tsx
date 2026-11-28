import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';
import { gitConfig } from './shared';

export const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <Image
          src="/logoblanco.png"
          alt="Senda"
          width={420}
          height={110}
          priority
          className="h-7 w-auto brightness-0 dark:brightness-100"
        />
      ),
    },
    links: [
      {
        text: 'Inicio',
        url: '/docs',
        active: 'url',
      },
      {
        text: 'Qué es Senda',
        url: '/docs/que-es-senda',
      },
      {
        text: 'Arquitectura',
        url: '/docs/arquitectura',
      },
      {
        text: 'Cómo funciona',
        url: '/docs/como-funciona',
      },
      {
        text: 'Seguridad',
        url: '/docs/seguridad',
      },
      {
        text: 'Visión',
        url: '/docs/vision',
      },
    ],
  };
}
