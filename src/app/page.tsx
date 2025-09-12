

import BirthdayCountdown from '@/components/birthday-countdown';
import Sparkles from '@/components/sparkles';
import { Cake, Gift, Heart, MessageSquare, GalleryHorizontal } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import PhotoGallery from '@/components/photo-gallery';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      <Sparkles />
      <main className="flex-1 z-10">
        <section className="w-full pt-20 pb-12 md:pt-28 md:pb-20">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="flex justify-center mb-4 animate-in fade-in zoom-in duration-1000">
              <Cake className="w-16 h-16 text-accent" />
            </div>
            <h1 className="text-5xl md:text-7xl font-headline tracking-tighter mb-4 animate-in fade-in slide-in-from-top-12 duration-700 ease-in-out bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
              Happy Birthday, Meehu!
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl animate-in fade-in slide-in-from-top-16 duration-900 ease-in-out">
              Counting down the moments to your special day.
            </p>
          </div>
        </section>
        
        <div className="-mt-16 z-10 relative animate-in fade-in slide-in-from-bottom-20 duration-1000 ease-in-out">
          <BirthdayCountdown />
        </div>

        <section className="w-full py-12 md:py-20 animate-in fade-in zoom-in-95 duration-1000 ease-in-out delay-500">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto bg-card/80 p-8 rounded-xl shadow-lg border border-primary/20 backdrop-blur-sm">
              <div className="flex justify-center mb-4">
                <Gift className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-3xl font-headline text-primary-foreground text-center mb-4">A Birthday Wish</h2>
              <div className="text-lg text-center text-muted-foreground space-y-6">
                <div className="flex justify-center">
                    <Image 
                        src="https://picsum.photos/seed/birthday-wish/400/400" 
                        alt="A special birthday moment"
                        width={400}
                        height={400}
                        data-ai-hint="happy birthday"
                        className="rounded-lg shadow-lg"
                    />
                </div>
                <p>
                  Wishing you a day filled with love, joy, and everything beautiful. Happy Birthday, Meehu!
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-20 animate-in fade-in zoom-in-95 duration-1000 ease-in-out delay-500">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto bg-card/80 p-8 rounded-xl shadow-lg border border-primary/20 backdrop-blur-sm">
              <div className="flex justify-center mb-4">
                <Heart className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-3xl font-headline text-primary-foreground text-center mb-4">A Message from Your Teacher</h2>
              <div className="text-lg text-center text-muted-foreground space-y-4">
                <p>
                  Happy Birthday to the best student I have ever had the joy of teaching. Your vibrant energy and constant smile light up any room.
                </p>
                <p>
                  You are more than just a student; you are a wonderful friend. Keep shining, Meehu!
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-20 animate-in fade-in zoom-in-95 duration-1000 ease-in-out delay-700">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-5xl mx-auto">
              <div className="flex justify-center mb-8">
                <div className="flex items-center gap-2">
                  <GalleryHorizontal className="w-10 h-10 text-accent" />
                  <h2 className="text-3xl font-headline text-primary-foreground text-center">Photo Memories</h2>
                </div>
              </div>
              <PhotoGallery />
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-20 animate-in fade-in zoom-in-95 duration-1000 ease-in-out delay-800">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto bg-card/80 p-8 rounded-xl shadow-lg border border-primary/20 backdrop-blur-sm">
              <div className="flex justify-center mb-4">
                <MessageSquare className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-3xl font-headline text-primary-foreground text-center mb-4">Wishes Timeline</h2>
              <p className="text-lg text-muted-foreground mb-6">
                See all the lovely messages from your friends and family, and leave your own special wish for Meehu.
              </p>
              <Link href="/wishes" className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                View Wishes
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary/90 text-primary-foreground/80 py-6 mt-12 z-10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-sm">Made with ❤️ for our dear friend Meehu</p>
        </div>
      </footer>
    </div>
  );
}
