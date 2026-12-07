import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';
import { gitConfig } from './shared';

export const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <Image
          src="/senda-logo-horizontal-verde.png"
          alt="Senda"
          width={3650}
          height={800}
          priority
          className="h-8 w-auto"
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
