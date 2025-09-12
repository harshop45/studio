import WishForm from "@/components/wish-form";
import WishList from "@/components/wish-list";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function WishesPage() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-gradient-to-b from-background to-secondary/20">
      <header className="py-4 px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline">
          <ChevronLeft className="w-4 h-4" />
          Back to Birthday Page
        </Link>
      </header>
      <main className="flex-1 container mx-auto px-4 md:px-6 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-headline tracking-tighter bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            Wishes for Meehu
          </h1>
          <p className="max-w-xl mx-auto text-muted-foreground md:text-lg mt-4">
            A collection of beautiful messages for a beautiful person.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
             <WishList />
          </div>
          <div>
            <div className="sticky top-8">
              <WishForm />
            </div>
          </div>
        </div>
      </main>
       <footer className="bg-primary/90 text-primary-foreground/80 py-6 mt-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-sm">Made with ❤️ for our dear friend Meehu</p>
        </div>
      </footer>
    </div>
  );
}