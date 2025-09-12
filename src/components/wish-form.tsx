
'use client';

import { useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";
import { submitWish } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button className="w-full bg-accent hover:bg-accent/90" type="submit" disabled={pending}>
      {pending ? 'Sending...' : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Send your wish
        </>
      )}
    </Button>
  );
}

const initialState = {
  message: '',
  success: false,
};

export default function WishForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [state, formAction] = useFormState(async (prevState: any, formData: FormData) => {
    const result = await submitWish(formData);
    if (result.success) {
      toast({
        title: "Wish Sent!",
        description: result.message,
      });
      formRef.current?.reset();
    } else {
      toast({
        title: "Uh oh!",
        description: result.message,
        variant: 'destructive'
      });
    }
    return result;
  }, initialState);


  return (
    <Card className="shadow-lg border-primary/20 backdrop-blur-sm bg-card/80">
      <form action={formAction} ref={formRef}>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary-foreground">Leave a Wish</CardTitle>
          <CardDescription>
            Add your own special message to the timeline for Meehu.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="name">Your Name</Label>
            <Input id="name" name="name" type="text" placeholder="e.g. A Friend" required />
          </div>
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="wish">Your Wish</Label>
            <Textarea id="wish" name="wish" placeholder="Write something lovely..." required />
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
