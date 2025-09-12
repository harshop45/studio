
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getAIBirthdayWish, submitWish } from '@/app/actions';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Send } from 'lucide-react';
import { Separator } from './ui/separator';

const wishFormSchema = z.object({
  name: z.string().min(2, { message: 'Please enter your name.' }),
  wish: z.string().min(10, { message: 'Your wish must be at least 10 characters long.' }),
  ai_prompt: z.string().optional(),
  use_emojis: z.boolean().default(true).optional(),
});

type WishFormValues = z.infer<typeof wishFormSchema>;

export default function WishForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<WishFormValues>({
    resolver: zodResolver(wishFormSchema),
    defaultValues: {
      name: '',
      wish: '',
      ai_prompt: '',
      use_emojis: true,
    },
  });

  const handleAiGenerate = async () => {
    const { name, ai_prompt, use_emojis } = form.getValues();
    if (!name) {
      form.setError('name', { type: 'manual', message: 'Please enter your name first.' });
      return;
    }
    if (!ai_prompt) {
      form.setError('ai_prompt', { type: 'manual', message: 'Please provide a hint for the AI.' });
      return;
    }

    setIsGenerating(true);
    const result = await getAIBirthdayWish({
      userName: name,
      userInput: ai_prompt,
      useEmojis: !!use_emojis,
    });
    setIsGenerating(false);

    if (result.success && result.wish) {
      form.setValue('wish', result.wish, { shouldValidate: true });
      toast({
        title: 'AI Wish Generated!',
        description: 'The generated wish has been added to the message box below.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Oh no!',
        description: result.error || 'Could not generate an AI wish.',
      });
    }
  };

  const onSubmit = async (data: WishFormValues) => {
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('wish', data.wish);
    
    const result = await submitWish(formData);
    setIsSubmitting(false);

    if (result.success) {
      toast({
        title: 'Success!',
        description: result.message,
      });
      form.reset();
    } else {
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: result.message || 'Something went wrong.',
      });
    }
  };

  return (
    <Card className="w-full shadow-lg border-primary/20">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary-foreground">Craft a Personal Wish</CardTitle>
          <CardDescription>
            Or get a little help from our friendly AI to write the perfect birthday message for Meehu!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input id="name" {...form.register('name')} placeholder="e.g., Ayesha" />
            {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
          </div>
          
          <div className="p-4 border rounded-lg bg-secondary/30">
            <div className="flex flex-col gap-4">
                <div>
                    <Label htmlFor="ai_prompt" className="font-medium flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-accent" />
                        AI Wish Helper
                    </Label>
                    <Input id="ai_prompt" {...form.register('ai_prompt')} placeholder="Hint for the AI (e.g., 'mention our college days')" />
                     {form.formState.errors.ai_prompt && <p className="text-sm text-destructive mt-1">{form.formState.errors.ai_prompt.message}</p>}
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox id="use_emojis" {...form.register('use_emojis')} defaultChecked/>
                  <Label htmlFor="use_emojis" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Include Emojis
                  </Label>
                </div>
                <Button type="button" variant="outline" onClick={handleAiGenerate} disabled={isGenerating}>
                  {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Generate with AI
                </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="wish">Your Birthday Message</Label>
            <Textarea id="wish" {...form.register('wish')} placeholder="Write your heartfelt message here..." rows={5} />
            {form.formState.errors.wish && <p className="text-sm text-destructive">{form.formState.errors.wish.message}</p>}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
            Send Wish
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
