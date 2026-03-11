'use server';
/**
 * @fileOverview This file implements an AI-powered job recommendation system for graduates.
 *
 * - recommendJobs - A function that provides personalized job recommendations based on a graduate's profile.
 * - GraduateProfileInput - The input type for the recommendJobs function, detailing the graduate's qualifications.
 * - JobRecommendationOutput - The return type for the recommendJobs function, listing recommended jobs with match scores.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GraduateEducationSchema = z.object({
  degree: z.string().describe('The degree obtained (e.g., "B.S. in Computer Science")'),
  institution: z.string().describe('The educational institution attended'),
  graduationYear: z.number().describe('The year of graduation'),
});

const GraduateExperienceSchema = z.object({
  title: z.string().describe('Job title (e.g., "Software Engineer Intern")'),
  company: z.string().describe('Company name'),
  duration: z.string().describe('Duration of employment (e.g., "6 months", "Jan 2022 - Dec 2023")'),
  description: z
    .string()
    .describe('Brief description of responsibilities and achievements'),
});

const GraduateProfileInputSchema = z.object({
  skills: z
    .array(z.string())
    .describe('A list of skills the graduate possesses (e.g., "Python", "React", "Cloud Computing")'),
  education: z
    .array(GraduateEducationSchema)
    .describe('A list of educational background entries'),
  experience: z
    .array(GraduateExperienceSchema)
    .describe('A list of professional experience entries'),
  resumeDataUri: z
    .string()
    .optional()
    .describe(
      "An optional resume/CV of the graduate, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

export type GraduateProfileInput = z.infer<typeof GraduateProfileInputSchema>;

const JobRecommendationSchema = z.object({
  title: z.string().describe('The title of the recommended job'),
  company: z.string().describe('The company offering the job'),
  location: z.string().describe('The location of the job'),
  description: z.string().describe('A brief description of the job and its responsibilities'),
  matchScore: z
    .number()
    .min(0)
    .max(100)
    .describe('A match score (0-100) indicating how well the graduate\u2019s profile aligns with the job requirements'),
});

const JobRecommendationOutputSchema = z.object({
  recommendations: z
    .array(JobRecommendationSchema)
    .describe('A list of personalized job recommendations'),
});

export type JobRecommendationOutput = z.infer<
  typeof JobRecommendationOutputSchema
>;

export async function recommendJobs(
  input: GraduateProfileInput
): Promise<JobRecommendationOutput> {
  return graduateJobRecommendationFlow(input);
}

const graduateJobRecommendationPrompt = ai.definePrompt({
  name: 'graduateJobRecommendationPrompt',
  input: {schema: GraduateProfileInputSchema},
  output: {schema: JobRecommendationOutputSchema},
  prompt: `You are an AI job recommendation engine for graduates. Your goal is to provide highly relevant job postings based on a graduate's professional profile.

Analyze the provided graduate profile thoroughly. Based on their skills, education, and experience, suggest up to 5 job recommendations that would be an excellent fit for their qualifications and career aspirations. For each recommendation, provide the job title, the company offering the job, its location, a brief description of the role and responsibilities, and a match score from 0 to 100, indicating the degree of alignment between the graduate's profile and the job.

Here is the graduate's profile:

Skills: {{#each skills}}- {{{this}}}\n{{/each}}

Education:
{{#each education}}
  - Degree: {{{degree}}}, Institution: {{{institution}}}, Graduation Year: {{{graduationYear}}}
{{/each}}

Experience:
{{#each experience}}
  - Title: {{{title}}}, Company: {{{company}}}, Duration: {{{duration}}}
    Description: {{{description}}}
{{/each}}

{{#if resumeDataUri}}
Resume/CV: {{media url=resumeDataUri}}
{{/if}}

Provide your recommendations in a structured JSON format as described by the output schema.
`,
});

const graduateJobRecommendationFlow = ai.defineFlow(
  {
    name: 'graduateJobRecommendationFlow',
    inputSchema: GraduateProfileInputSchema,
    outputSchema: JobRecommendationOutputSchema,
  },
  async input => {
    const {output} = await graduateJobRecommendationPrompt(input);
    return output!;
  }
);
