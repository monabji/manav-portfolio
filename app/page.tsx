import { Welcome } from '@/components/welcome';

export const dynamic = 'force-static';

export default function Home() {
  return (
    <main className="route-stage home-stage" id="main-content">
      <Welcome />
    </main>
  );
}
