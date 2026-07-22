"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Online Shopping Application",
    description:
      "A cross-platform e-commerce app built with Flutter using a modular, feature-based architecture. Uses GetX for state management and Firebase for authentication, product catalog, cart, wishlist, reviews, and user profiles.",
    imageUrl: "/placeholder.svg?height=200&width=300",
    githubUrl: "https://github.com/Jitendra797/online_shopping",
    liveUrl: "https://example.com",
  },
  {
    title: "Blog Post Platform",
    description:
      "A scalable backend API for a blogging platform built with NestJS and MongoDB, featuring RESTful endpoints for content management and a modular, maintainable architecture.",
    imageUrl: "/placeholder.svg?height=200&width=300",
    githubUrl: "https://github.com/Jitendra797/blog-post",
    liveUrl: "https://example.com",
  },
  {
    title: "ToDo App Using Flutter",
    description:
      "Implemented a user-friendly interface with intuitive navigation and clear task organization.",
    imageUrl: "/placeholder.svg?height=200&width=300",
    githubUrl: "https://github.com/Jitendra797/Flutter_ToDoApp",
    liveUrl: "https://example.com",
  },
  {
    title: "Insta Pro",
    description:
      "Using the flutter for frontend and nestjs for backend I created an with instagram features.",
    imageUrl: "/placeholder.svg?height=200&width=300",
    githubUrl: "https://github.com/Jitendra797/Insta-Pro",
    liveUrl: "https://example.com",
  },
  {
    title: "Readme Generator",
    description:
      "Giving the github link it will generate the readme file for our project.",
    imageUrl: "/placeholder.svg?height=200&width=300",
    githubUrl: "https://github.com/Jitendra797/ReadmeGenerator",
    liveUrl: "https://example.com",
  },
  {
    title: "Hashnode",
    description: "A Social media app to post all our articles.",
    imageUrl: "/placeholder.svg?height=200&width=300",
    githubUrl: "https://github.com/Jitendra797/hashnode",
    liveUrl: "https://example.com",
  },
  {
    title: "Duolingo Clone",
    description: "Using Recat Expo I have cloned the Duolingo App.",
    imageUrl: "/placeholder.svg?height=200&width=300",
    githubUrl: "https://github.com/Jitendra797/Duolingo",
    liveUrl: "https://example.com",
  },
];

const INITIAL_COUNT = 6;

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll
    ? projects
    : projects.slice(0, INITIAL_COUNT);
  const hasMore = projects.length > INITIAL_COUNT;

  return (
    <div className="space-y-6">
      <div className="bg-muted/50 rounded-lg p-4 text-center text-muted-foreground">
        Images and live demos will be added shortly
      </div>

      <h2 className="text-3xl font-bold">Projects</h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={index} {...project} liveUrl={undefined} />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={() => setShowAll((prev) => !prev)}>
            {showAll ? "View Less" : "View More"}
          </Button>
        </div>
      )}
    </div>
  );
}
