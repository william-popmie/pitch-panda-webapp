import { z } from "zod";

export const FounderSchema = z.object({
  name: z.string().describe("Full name of the founder"),
  title: z.string().describe("Title or role, e.g. CEO, CTO"),
  background: z.string().describe("Brief background and relevant experience"),
});

export const CompetitorSchema = z.object({
  name: z.string().describe("Name of the competitor company"),
  description: z.string().describe("What they do and how they compete with this startup"),
});

export const StartupAnalysisSchema = z.object({
  problem: z.string().describe("The core problem the startup is solving"),
  solution: z.string().describe("How the startup solves that problem"),
  founders: z.array(FounderSchema).describe("List of known founders"),
  competitors: z.array(CompetitorSchema).describe("List of main competitors in the space"),
});

export type Founder = z.infer<typeof FounderSchema>;
export type Competitor = z.infer<typeof CompetitorSchema>;
export type StartupAnalysis = z.infer<typeof StartupAnalysisSchema>;
