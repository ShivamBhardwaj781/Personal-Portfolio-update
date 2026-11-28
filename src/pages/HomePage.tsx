import { routeMeta } from '@/data/routes';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Hero } from '@/components/home/Hero';
import { WorkStory } from '@/components/home/WorkStory';
import { MoreWork } from '@/components/home/MoreWork';
import { Experience } from '@/components/home/Experience';
import { Stack } from '@/components/home/Stack';
import { Contact } from '@/components/home/Contact';

export default function HomePage() {
  useDocumentMeta(routeMeta('/'));
  return (
    <>
      <Hero />
      <WorkStory />
      <MoreWork />
      <Experience />
      <Stack />
      <Contact />
    </>
  );
}
