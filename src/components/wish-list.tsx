
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";

const wishes = [
  {
    name: "Aisha",
    message: "Happy Birthday, Meehu! You're not just a friend, you're a treasure. Wishing you a day as beautiful as your heart. 🎉",
  },
  {
    name: "Zayn",
    message: "To my dearest Meehu, may your birthday be filled with endless joy, laughter, and unforgettable moments. Let's celebrate soon!",
  },
  {
    name: "Fatima",
    message: "Happy birthday to the one who brings so much light into our lives! Meehu, your kindness and smile are contagious. ❤️",
  },
  {
    name: "Omar",
    message: "Another year of you is a reason for us all to celebrate! Happy birthday, Meehu. Stay amazing!",
  },
   {
    name: "AI Friend ✨",
    message: "Sending you a universe of love on your special day, Meehu! May your year ahead be as bright and wonderful as your spirit. 🎂🥳",
  },
  {
    name: "Layla",
    message: "Here's to more adventures, more laughs, and more memories with you, Meehu. Happy birthday, bestie!",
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
