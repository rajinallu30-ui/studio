"use client";
import { useState } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { topics, type Topic } from "@/app/lib/data";
import ContentSection from "@/components/content-section";
import CourseDetailsTool from "@/components/course-details-tool";
import { Bot, Languages } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "./ui/separator";

export default function AppLayout() {
  const [activeTopic, setActiveTopic] = useState<Topic>(topics[0]);

  const renderContent = () => {
    if (activeTopic.id === "course-details") {
      return <CourseDetailsTool topic={activeTopic} />;
    }
    return <ContentSection topic={activeTopic} />;
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Bot className="h-6 w-6" />
              </div>
              <h1 className="text-xl font-headline font-bold">PenmAI</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {topics.map((topic) => (
                <SidebarMenuItem key={topic.id}>
                  <SidebarMenuButton
                    onClick={() => setActiveTopic(topic)}
                    isActive={activeTopic.id === topic.id}
                  >
                    <topic.icon />
                    <span>{topic.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="md:hidden" />
              <h2 className="text-xl font-headline font-semibold">
                {activeTopic.title}
              </h2>
            </div>
            <div className="flex items-center gap-4">
                <Languages className="h-5 w-5 text-muted-foreground" />
                <Select defaultValue="en">
                    <SelectTrigger className="w-[120px]">
                        <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="de">Deutsch</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 md:p-8">{renderContent()}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
