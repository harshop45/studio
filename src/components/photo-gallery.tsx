
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export default function PhotoGallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {PlaceHolderImages.map((photo) => (
        <Card key={photo.id} className="overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-primary/10">
          <CardContent className="p-0">
            <div className="aspect-w-3 aspect-h-2">
              <Image
                src={photo.imageUrl}
                alt={photo.description}
                width={600}
                height={400}
                data-ai-hint={photo.imageHint}
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              />
            </div>
             <div className="p-4">
                <p className="text-sm text-muted-foreground italic">{photo.description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
