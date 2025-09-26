"use client";
import type { Topic } from "@/app/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ImageIcon, Loader2 } from "lucide-react";
import { useState } from "react";
import { handleGenerateImage } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Skeleton } from "./ui/skeleton";
import { PlaceHolderImages } from "@/lib/placeholder-images";

type ContentSectionProps = {
  topic: Topic;
};

export default function ContentSection({ topic }: ContentSectionProps) {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const placeholderImage = PlaceHolderImages.find(p => p.id === topic.id);

  const onGenerateImage = async () => {
    setIsLoading(true);
    setGeneratedImage(null);
    const result = await handleGenerateImage(topic.content);
    setIsLoading(false);
    if (result.success && result.data?.imageUri) {
      setGeneratedImage(result.data.imageUri);
    } else {
      toast({
        variant: "destructive",
        title: "Image Generation Failed",
        description:
          result.error || "An unknown error occurred. Please try again.",
      });
    }
  };

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden shadow-lg">
        <div className="relative h-64 w-full">
            {isLoading && <Skeleton className="h-full w-full" />}
            {!isLoading && (
              <Image
                src={generatedImage || placeholderImage?.imageUrl || "https://picsum.photos/seed/placeholder/1200/800"}
                alt={topic.title}
                fill
                className="object-cover"
                data-ai-hint={generatedImage ? "generated content" : placeholderImage?.imageHint}
              />
            )}
        </div>
        <CardHeader>
          <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="font-headline text-3xl">{topic.title}</CardTitle>
            <Button onClick={onGenerateImage} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <ImageIcon />
              )}
              <span>{isLoading ? "Generating..." : "Generate Image"}</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div
            className="prose prose-lg max-w-none text-foreground/90"
            dangerouslySetInnerHTML={{ __html: topic.content }}
          ></div>
        </CardContent>
      </Card>
    </div>
  );
}
