
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const mockWishes = [
  {
    name: 'Your Teacher',
    wish: "Happy Birthday to the best student I have ever had the joy of teaching. Your vibrant energy and constant smile light up any room. You are more than just a student; you are a wonderful friend. Keep shining, Meehu!",
    avatar: 'T'
  },
  {
    name: 'A Friend',
    wish: "Happy birthday to my bestie, Meehu! You have no idea how much your kindness has meant to me. You've shown me that there are still people out there with genuinely good hearts, and you've treated me so well. I'm so grateful for you.",
    avatar: 'F'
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
