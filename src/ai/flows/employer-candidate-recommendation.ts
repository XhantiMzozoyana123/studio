'use server';
/**
 * @fileOverview This file defines a Genkit flow for recommending graduate candidates to employers.
 *
 * - employerCandidateRecommendation - A function that handles the candidate recommendation process.
 * - EmployerCandidateRecommendationInput - The input type for the employerCandidateRecommendation function.
 * - EmployerCandidateRecommendationOutput - The return type for the employerCandidateRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CandidateProfileSchema = z.object({
  id: z.string().describe('Unique identifier for the candidate.'),
  name: z.string().describe('Full name of the candidate.'),
  skills: z.array(z.string()).describe('List of technical and soft skills.'),
  education: z.array(z.string()).describe('Educational background, e.g., "B.Sc. Computer Science, University of XYZ".'),
  experience: z.array(z.string()).describe('Work experience, e.g., "Software Engineer, ABC Corp, 2 years".'),
  summary: z.string().optional().describe('A brief summary of the candidate\'s professional profile.'),
});

const JobPostingSchema = z.object({
  title: z.string().describe('Job title.'),
  description: z.string().describe('Detailed job description including responsibilities and company info.'),
  requiredSkills: z.array(z.string()).describe('List of essential skills for the role.'),
  preferredSkills: z.array(z.string()).optional().describe('List of desirable but not mandatory skills.'),
  minExperienceYears: z.number().optional().describe('Minimum years of experience required.'),
});

export const EmployerCandidateRecommendationInputSchema = z.object({
  jobPosting: JobPostingSchema.describe('The job posting for which candidates are being recommended.'),
  candidateProfiles: z.array(CandidateProfileSchema).describe('A list of graduate candidate profiles to evaluate.'),
});
export type EmployerCandidateRecommendationInput = z.infer<typeof EmployerCandidateRecommendationInputSchema>;

const RecommendedCandidateSchema = z.object({
  candidateId: z.string().describe('The unique identifier of the recommended candidate.'),
  relevanceScore: z.number().min(0).max(100).describe('A score indicating how relevant the candidate is to the job posting (0-100).'),
  reasoning: z.string().describe('A brief explanation of why this candidate is suitable for the job.'),
});

export const EmployerCandidateRecommendationOutputSchema = z.array(RecommendedCandidateSchema)
  .describe('A list of recommended candidates with their relevance scores and reasoning.');
export type EmployerCandidateRecommendationOutput = z.infer<typeof EmployerCandidateRecommendationOutputSchema>;

const employerCandidateRecommendationPrompt = ai.definePrompt({
  name: 'employerCandidateRecommendationPrompt',
  input: { schema: EmployerCandidateRecommendationInputSchema },
  output: { schema: EmployerCandidateRecommendationOutputSchema },
  prompt: `You are an expert recruitment specialist. Your task is to recommend suitable graduate candidates for a given job posting based on their profiles.

Here is the job posting:
Title: {{{jobPosting.title}}}
Description: {{{jobPosting.description}}}
Required Skills: {{#each jobPosting.requiredSkills}}
- {{{this}}}
{{/each}}
{{#if jobPosting.preferredSkills}}Preferred Skills: {{#each jobPosting.preferredSkills}}
- {{{this}}}
{{/each}}{{/if}}
{{#if jobPosting.minExperienceYears}}Minimum Experience: {{{jobPosting.minExperienceYears}}} years{{/if}}

Consider the following graduate candidate profiles. For each candidate, evaluate their suitability for the job posting above.

Candidates:
{{#each candidateProfiles}}
---
Candidate ID: {{{id}}}
Name: {{{name}}}
Skills: {{#each skills}}
- {{{this}}}
{{/each}}
Education: {{#each education}}
- {{{this}}}
{{/each}}
Experience: {{#each experience}}
- {{{this}}}
{{/each}}
{{#if summary}}Summary: {{{summary}}}{{/if}}
{{/each}}

Based on the job requirements and candidate profiles, recommend the most suitable candidates. For each recommended candidate, provide their ID, a relevance score from 0-100, and a brief reasoning for your recommendation. If no candidates are suitable, return an empty array.`,
});

const employerCandidateRecommendationFlow = ai.defineFlow(
  {
    name: 'employerCandidateRecommendationFlow',
    inputSchema: EmployerCandidateRecommendationInputSchema,
    outputSchema: EmployerCandidateRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await employerCandidateRecommendationPrompt(input);
    return output!;
  }
);

export async function employerCandidateRecommendation(input: EmployerCandidateRecommendationInput): Promise<EmployerCandidateRecommendationOutput> {
  return employerCandidateRecommendationFlow(input);
}
