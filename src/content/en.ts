import type { Content } from "./types";

// PLACEHOLDER CONTENT: projects, experience and services are samples to replace.
export const en: Content = {
  meta: {
    title: "Mahmoud Ali, product and UI/UX designer",
    description: "Portfolio of Mahmoud Ali, product and UI/UX designer.",
  },
  draftNotice:
    "Draft site. Projects, experience, client quotes and contact details are placeholders.",
  nav: {
    home: "Mahmoud Ali",
    work: "Work",
    about: "About",
    services: "Services",
    contact: "Contact",
    switchLabel: "العربية",
    switchShort: "ع",
    skip: "Skip to content",
  },
  hero: {
    name: ["Mahmoud", "Ali"],
    role: "Product and UI/UX designer",
    intro:
      "I design apps and websites people get the hang of without being taught. This page is one of them, so go ahead and change it.",
    cta: "See the work",
  },
  controls: {
    title: "Adjust this site",
    weight: "Weight",
    corners: "Corners",
    colour: "Colour",
    palettes: ["Watermelon", "Swimming pool", "Mango"],
    shuffle: "Surprise me",
  },
  work: { title: "Work", open: "Read the case study" },
  caseStudy: {
    role: "Role",
    year: "Year",
    problem: "The problem",
    process: "How it was worked out",
    solution: "The solution",
    result: "The result",
    next: "Next project",
  },
  projects: {
    grocery: {
      title: "Sample: a grocery app",
      summary: "Repeating last week's shop in a few taps.",
      role: "Your role here",
      year: "Add the year",
      problem:
        "Sample text. Say who was struggling, what they were trying to do, and what got in their way. One real quote or observation from research works better than a general statement.",
      process: [
        {
          title: "Listen",
          text: "Sample text. Who you spoke to, and the one finding that changed the direction.",
        },
        {
          title: "Sketch",
          text: "Sample text. The options you compared and why the others were dropped.",
        },
        {
          title: "Test",
          text: "Sample text. What broke in testing and what you changed because of it.",
        },
      ],
      solution:
        "Sample text. Walk through the final design and link each main decision back to the problem.",
      result:
        "Sample text. Add a measured outcome here. If there are no numbers, say what you learned.",
    },
    clinic: {
      title: "Sample: clinic booking",
      summary: "Finding a free appointment without a phone call.",
      role: "Your role here",
      year: "Add the year",
      problem:
        "Sample text. Describe the situation before the project, for patients and for reception staff.",
      process: [
        {
          title: "Observe",
          text: "Sample text. What you saw when you watched people book.",
        },
        {
          title: "Map",
          text: "Sample text. The steps in the journey and where people gave up.",
        },
        {
          title: "Prototype",
          text: "Sample text. What you built to test the idea, and how fast.",
        },
      ],
      solution:
        "Sample text. Show the key screens and explain what each one removes from the old process.",
      result:
        "Sample text. Add a measured outcome here. If there are no numbers, say what you learned.",
    },
    transit: {
      title: "Sample: transit tickets",
      summary: "One ticket for the whole trip, however many changes.",
      role: "Your role here",
      year: "Add the year",
      problem:
        "Sample text. Explain what made the existing tickets confusing, and for whom.",
      process: [
        {
          title: "Ride",
          text: "Sample text. What you learned from taking the trip yourself.",
        },
        {
          title: "Simplify",
          text: "Sample text. What was merged, renamed or removed.",
        },
        {
          title: "Check",
          text: "Sample text. How you made sure it works in sunlight, offline and in a hurry.",
        },
      ],
      solution:
        "Sample text. Show the ticket in each state: before, during and after the trip.",
      result:
        "Sample text. Add a measured outcome here. If there are no numbers, say what you learned.",
    },
  },
  about: {
    title: "About",
    text: "Sample bio. Two or three sentences in Mahmoud's own voice: what he works on, what he cares about in a product, and what he is like to work with.",
    experienceTitle: "Experience",
    experience: [
      { role: "Latest job title", company: "Company name", period: "Year to now" },
      { role: "Previous job title", company: "Company name", period: "Year to year" },
      { role: "First job title", company: "Company name", period: "Year to year" },
    ],
    cv: "Open the CV",
  },
  services: {
    title: "Services",
    items: [
      {
        title: "Product design",
        text: "From a rough idea to screens a team can build.",
      },
      {
        title: "User research",
        text: "Interviews and usability tests that answer a specific question.",
      },
      {
        title: "Design systems",
        text: "Components and rules that keep a growing product consistent.",
      },
      {
        title: "Arabic and English interfaces",
        text: "Layouts planned for both directions from the first sketch.",
      },
    ],
    toolsTitle: "Tools",
    tools: ["Figma", "FigJam", "Tool name", "Tool name"],
  },
  // Only publish real quotes, with the person's permission.
  testimonials: {
    title: "What clients say",
    items: [
      {
        quote:
          "Sample quote. Put the strongest one here: what changed for the client after the project, in their own words.",
        name: "Client name",
        role: "Job title, company",
      },
      {
        quote: "Sample quote. What working with Mahmoud was like day to day.",
        name: "Client name",
        role: "Job title, company",
      },
      {
        quote: "Sample quote. A developer or product manager works well here.",
        name: "Colleague name",
        role: "Job title, company",
      },
    ],
  },
  contact: {
    title: "Got something to design?",
    text: "Send a few lines about the project and when you need it.",
  },
};
