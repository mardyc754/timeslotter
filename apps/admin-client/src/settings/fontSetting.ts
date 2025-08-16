import {
  Inter,
  JetBrains_Mono,
  Merriweather,
  Outfit,
  Roboto
} from 'next/font/google';

export const outfitSemiBold = Outfit({
  weight: '600',
  subsets: ['latin'],
  variable: '--font-outfit-semi-bold'
});

export const robotoBold = Roboto({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-roboto-bold'
});

export const inter = Inter({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-inter'
});

export const merriweather = Merriweather({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-merriweather'
});

export const jetBrainsMono = JetBrains_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-jetbrains-mono'
});
