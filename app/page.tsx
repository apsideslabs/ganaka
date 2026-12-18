import React from 'react';
import type { Metadata } from 'next';
import { HomeView } from '@/components/home/HomeView';

export const metadata: Metadata = {
  title: 'Gaṇaka — your Vedic chart, computed to the arcsecond',
  description:
    'Enter a birth time and place. Get sixteen divisional charts, Ṣaḍbala, Aṣṭakavarga and Vimśottarī timelines, each tied to the chapter it follows — plus a check on which readings change if your birth time is a few minutes out.',
  openGraph: {
    title: 'Gaṇaka — your Vedic chart, computed to the arcsecond',
    description:
      'Enter a birth time and place. Get sixteen divisional charts, Ṣaḍbala, Aṣṭakavarga and Vimśottarī timelines, each tied to the chapter it follows — plus a check on which readings change if your birth time is a few minutes out.',
    type: 'website',
  },
};

export default function HomePage() {
  return <HomeView />;
}
