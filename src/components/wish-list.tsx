
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";

const wishes = [
  {
    name: "Aisha",
    message: "Happy Birthday, Mehvish! Hope you have a day as amazing as you are! Wishing you all the best. 🎉",
  },
  {
    name: "Zayn",
    message: "Wishing you the happiest of birthdays! Let's celebrate soon! Can't wait to see you.",
  },
  {
    name: "Fatima",
    message: "Happy birthday to my dear friend! May your day be filled with joy, laughter, and everything you wished for. ❤️",
  },
  {
    name: "Omar",
    message: "Another year older, another year wiser! Happy birthday, Mehvish. Keep shining!",
  },
   {
    name: "AI Friend ✨",
    message: "Wishing you a birthday that's as bright and wonderful as your smile! May your year be filled with happiness and success. 🎂🥳",
  },
  {
    name: "Layla",
    message: "To many more years of friendship and fun. Happy birthday, Mehvish!",
  },
];

export default function WishList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {wishes.map((wish, index) => (
        <Card key={index} className="shadow-md hover:shadow-xl transition-shadow duration-300 border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-accent" />
              <span className="font-headline text-xl text-primary-foreground">{wish.name}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground italic">"{wish.message}"</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
