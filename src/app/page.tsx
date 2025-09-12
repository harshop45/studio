import BirthdayCountdown from '@/components/birthday-countdown';
import WishForm from '@/components/wish-form';
import WishList from '@/components/wish-list';
import PhotoGallery from '@/components/photo-gallery';
import PhotoUpload from '@/components/photo-upload';
import { PartyPopper, Gift, Camera, Heart, Cake } from 'lucide-react';
import { Card } from '@/components/ui/card';

const Section = ({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) => (
  <section className="w-full max-w-5xl mx-auto py-12 px-4 md:px-6">
    <div className="flex items-center gap-4 mb-8">
      <div className="text-primary">{icon}</div>
      <h2 className="text-3xl md:text-4xl font-headline text-primary-foreground tracking-wide">{title}</h2>
    </div>
    {children}
  </section>
);

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-background">
      <main className="flex-1">
        <section className="w-full pt-20 pb-12 md:pt-28 md:pb-20 bg-gradient-to-b from-background to-secondary/50">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="flex justify-center mb-4">
              <Cake className="w-16 h-16 text-accent" />
            </div>
            <h1 className="text-5xl md:text-7xl font-headline text-primary-foreground tracking-tighter mb-4">
              Happy Birthday, Mehvish!
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl">
              Counting down the moments to your special day.
            </p>
          </div>
        </section>
        
        <div className="-mt-16 z-10 relative">
          <BirthdayCountdown />
        </div>

        <Section title="Send Your Wish" icon={<Heart className="w-8 h-8" />}>
          <WishForm />
        </Section>

        <div className="bg-secondary/50">
          <Section title="Wishes from Friends" icon={<Gift className="w-8 h-8" />}>
            <WishList />
          </Section>
        </div>

        <Section title="Share a Memory" icon={<Camera className="w-8 h-8" />}>
          <PhotoUpload />
        </Section>

        <div className="bg-secondary/50">
          <Section title="Photo Album" icon={<PartyPopper className="w-8 h-8" />}>
            <PhotoGallery />
          </Section>
        </div>
      </main>

      <footer className="bg-primary/90 text-primary-foreground/80 py-6">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-sm">Made with ❤️ for our dear friend Mehvish</p>
        </div>
      </footer>
    </div>
  );
}
