
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const mockWishes = [
  {
    name: 'Her Teacher',
    wish: 'Happy Birthday to the best student I have ever had the joy of teaching. Your vibrant energy and constant smile light up any room. You are more than just a student; you are a wonderful friend. Keep shining, Meehu!',
    avatar: 'T'
  },
  {
    name: 'A Friend',
    wish: 'Wishing you the happiest of birthdays, Meehu! May your day be as bright and wonderful as you are.',
    avatar: 'F'
  },
  {
    name: 'Your Pal',
    wish: 'Happy birthday! Hope you have a day filled with cake, presents, and everything you wished for.',
    avatar: 'P'
  },
];


export default function WishList() {
  return (
    <div className="space-y-6">
      {mockWishes.map((item, index) => (
        <Card key={index} className="bg-card/80 border-primary/10 shadow-md backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-4" style={{animationDelay: `${index * 150}ms`, animationFillMode: 'backwards'}}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Avatar>
                <AvatarImage />
                <AvatarFallback className="bg-primary text-primary-foreground">{item.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold text-primary-foreground">{item.name}</p>
                <p className="mt-2 text-muted-foreground">{item.wish}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
