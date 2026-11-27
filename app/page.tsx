import { Hero } from '@/components/Hero';
import { OnTheMenu } from '@/components/OnTheMenu';
import { Day } from '@/components/Day';
import { Bite } from '@/components/Bite';
import { Favourites } from '@/components/Favourites';
import { Wall } from '@/components/Wall';

export default function HomePage() {
  return (
    <>
      <Hero />
      <OnTheMenu />
      <Day />
      <Bite />
      <Favourites />
      <Wall />
    </>
  );
}
