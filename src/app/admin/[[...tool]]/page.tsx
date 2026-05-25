import { NextStudio } from 'next-sanity/studio';

import config from '../../../../sanity.config';

export const dynamic = 'force-static';
export const metadata = {
  title: 'Arboré House — Studio Admin',
  robots: { index: false },
};

export default function AdminPage() {
  return <NextStudio config={config} />;
}
