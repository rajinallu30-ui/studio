import type { LucideIcon } from "lucide-react";
import { Apple, Baby, GraduationCap, HeartPulse, Paintbrush, Stethoscope } from "lucide-react";

export type Topic = {
  id: string;
  title: string;
  icon: LucideIcon;
  content: string;
};

export const topics: Topic[] = [
  {
    id: "health-fitness",
    title: "Health & Fitness",
    icon: HeartPulse,
    content: `
      <h3 class="font-headline text-2xl font-bold mb-4">Embrace a Healthy Lifestyle</h3>
      <p class="mb-4">Staying active and eating well are key to feeling your best, both inside and out. For girls, focusing on health and fitness is about strength, energy, and confidence, not just appearance.</p>
      <p class="mb-4">Incorporate activities you love, like dancing, swimming, or hiking. A balanced diet with fruits, vegetables, lean proteins, and whole grains will fuel your body and mind. Remember to stay hydrated and get enough sleep to support your overall well-being.</p>
      <p class="font-medium">It's a journey of self-love and care that makes you stronger and more vibrant every day.</p>
    `,
  },
  {
    id: "makeup-ideas",
    title: "Makeup Ideas",
    icon: Paintbrush,
    content: `
      <h3 class="font-headline text-2xl font-bold mb-4">Creative & Fun Makeup Tips</h3>
      <p class="mb-4">Makeup is a wonderful way to express your creativity and enhance your natural beauty. For a young audience, the key is to keep it light, fresh, and fun.</p>
      <p class="mb-4">Start with a good skincare routine. A tinted moisturizer or BB cream can even out your skin tone without feeling heavy. A touch of blush, a swipe of mascara, and a tinted lip balm are perfect for a natural, everyday look.</p>
      <p class="font-medium">Don't be afraid to experiment with a little shimmer on your eyes or a fun eyeliner color for special occasions. Most importantly, have fun and feel confident in your own skin!</p>
    `,
  },
  {
    id: "course-details",
    title: "Higher Studies",
    icon: GraduationCap,
    content: `
      <h3 class="font-headline text-2xl font-bold mb-4">Exploring Your Future in Higher Education</h3>
      <p class="mb-4">Choosing a path for higher studies is an exciting step towards your future career and personal growth. There's a vast world of courses available, from sciences and arts to technology and humanities.</p>
      <p class="mb-4">For example, a degree in Computer Science can open doors to careers in software development, AI, and cybersecurity. A course in Environmental Science might lead you to work on solutions for climate change. A degree in Fine Arts could be your first step to becoming a professional artist or designer.</p>
      <p class="mb-4">Researching different fields helps you find what you're passionate about. Consider visiting university websites, talking to counselors, and exploring subjects that spark your curiosity.</p>
      <p class="font-medium">Below, you can use our tool to get information tailored to be more encouraging and appropriate for your age.</p>
    `,
  },
  {
    id: "diet-foods",
    title: "Diet & Nutrition",
    icon: Apple,
    content: `
      <h3 class="font-headline text-2xl font-bold mb-4">Fueling Your Body with Healthy Foods</h3>
      <p class="mb-4">A healthy diet is about nourishment and balance, not restriction. Eating a variety of nutritious foods gives you the energy to learn, play, and grow.</p>
      <p class="mb-4">Focus on whole foods: colorful fruits and vegetables, lean proteins like chicken and beans, healthy fats from avocados and nuts, and whole grains such as oats and quinoa. These foods provide essential vitamins and minerals.</p>
      <p class="font-medium">Snack smart with options like yogurt, fruit, or a handful of almonds. A balanced diet supports a healthy body and a sharp mind, empowering you to take on the world.</p>
    `,
  },
  {
    id: "pregnancy-info",
    title: "Pregnancy Information",
    icon: Baby,
    content: `
      <h3 class="font-headline text-2xl font-bold mb-4">Understanding Pregnancy: A Guide for Adolescents</h3>
      <p class="mb-4">Pregnancy is a significant life event, and having accurate information is crucial, especially for adolescents. This section provides responsible and supportive guidance.</p>
      <p class="mb-4">A pregnancy journey involves physical and emotional changes. It's vital to seek support from trusted adults like parents, guardians, or healthcare professionals. Prenatal care is essential for the health of both the mother and the baby, involving regular check-ups, proper nutrition, and avoiding harmful substances.</p>
      <p class="font-medium">Understanding the options available and making informed decisions is a sign of strength and maturity. There are many resources available to provide confidential help and support.</p>
    `,
  },
  {
    id: "newborn-care",
    title: "Newborn Care",
    icon: Stethoscope,
    content: `
      <h3 class="font-headline text-2xl font-bold mb-4">Caring for a Newborn</h3>
      <p class="mb-4">Caring for a newborn is a journey of love and learning. The first few months are all about bonding and meeting the baby's needs for feeding, sleeping, and comfort.</p>
      <p class="mb-4">Newborns communicate through crying, and you'll learn to recognize their cues for hunger, sleepiness, or a diaper change. Safe sleep practices, like placing the baby on their back in a crib, are vital. Feeding, whether by breast or bottle, is a time for nourishment and connection.</p>
      <p class="font-medium">It's a demanding role, but also incredibly rewarding. Don't hesitate to ask for help from family, friends, or healthcare providers. Every moment is a chance to build a beautiful bond.</p>
    `,
  },
];
