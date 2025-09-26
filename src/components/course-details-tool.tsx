"use client";
import type { Topic } from "@/app/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { GraduationCap, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { handleGenerateCourseDetails } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Skeleton } from "./ui/skeleton";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";

type CourseDetailsToolProps = {
  topic: Topic;
};

const formSchema = z.object({
  age: z.coerce
    .number()
    .min(13, "Age must be 13 or older.")
    .max(100, "Please enter a valid age."),
});

export default function CourseDetailsTool({ topic }: CourseDetailsToolProps) {
  const [generatedDetails, setGeneratedDetails] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const placeholderImage = PlaceHolderImages.find((p) => p.id === topic.id);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 16,
    },
  });

  const onGenerateDetails = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setGeneratedDetails(null);
    const result = await handleGenerateCourseDetails(topic.content, values.age);
    setIsLoading(false);
    if (result.success && result.data?.ageAppropriateDetails) {
      setGeneratedDetails(result.data.ageAppropriateDetails);
    } else {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description:
          result.error || "An unknown error occurred. Please try again.",
      });
    }
  };

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden shadow-lg">
        <div className="relative h-64 w-full">
          <Image
            src={
              placeholderImage?.imageUrl ||
              "https://picsum.photos/seed/placeholder/1200/800"
            }
            alt={topic.title}
            fill
            className="object-cover"
            data-ai-hint={placeholderImage?.imageHint}
            priority
          />
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">{topic.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="prose prose-lg max-w-none text-foreground/90"
            dangerouslySetInnerHTML={{ __html: topic.content }}
          ></div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="font-headline text-2xl">
                Age-Appropriate Course Guide
              </CardTitle>
              <CardDescription>
                Enter your age to get a more encouraging perspective.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onGenerateDetails)}>
            <CardContent>
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Age</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="e.g., 16"
                        className="max-w-xs"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <GraduationCap />
                )}
                <span>{isLoading ? "Filtering..." : "Filter Details"}</span>
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {(isLoading || generatedDetails) && (
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Your Personal Guide</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[90%]" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[70%]" />
              </div>
            ) : (
              <div className="prose prose-lg max-w-none text-foreground/90">
                {generatedDetails}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
