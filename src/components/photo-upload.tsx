
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud } from "lucide-react";

export default function PhotoUpload() {
  const { toast } = useToast();

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Feature in development",
      description: "Photo uploads are coming soon. Thanks for your excitement!",
    });
  };

  return (
    <Card className="max-w-lg mx-auto shadow-lg border-primary/20">
      <form onSubmit={handleUpload}>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary-foreground">Add to the Album</CardTitle>
          <CardDescription>
            Upload a special picture with Mehvish for everyone to see.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="picture">Picture</Label>
            <Input id="picture" type="file" className="file:text-primary file:font-semibold" />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full bg-accent hover:bg-accent/90" type="submit">
            <UploadCloud className="mr-2 h-4 w-4" />
            Upload Photo
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
