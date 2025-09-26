"use server";

import { generateAgeAppropriateCourseDetails } from "@/ai/flows/generate-age-appropriate-course-details";
import { generateContentRelatedImage } from "@/ai/flows/generate-content-related-image";

export async function handleGenerateImage(contentDescription: string) {
  try {
    const result = await generateContentRelatedImage({ contentDescription });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error generating image:", error);
    return { success: false, error: "Failed to generate image." };
  }
}

export async function handleGenerateCourseDetails(
  courseDetails: string,
  userAge: number
) {
  try {
    const result = await generateAgeAppropriateCourseDetails({
      courseDetails,
      userAge,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error generating course details:", error);
    return { success: false, error: "Failed to generate course details." };
  }
}
