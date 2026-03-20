'use server';
/**
 * @fileOverview An AI agent that analyzes visitor statistics and provides natural language summaries of trends, peak hours, and common visit purposes.
 *
 * - adminTrendInsights - A function that handles the generation of visitor trend insights.
 * - AdminTrendInsightsInput - The input type for the adminTrendInsights function.
 * - AdminTrendInsightsOutput - The return type for the adminTrendInsights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AdminTrendInsightsInputSchema = z.object({
  customDateRange: z
    .string()
    .describe(
      'The custom date range for which the statistics are provided (e.g., "from 2023-01-01 to 2023-01-31").'
    ),
  dailyVisitorCounts: z
    .array(
      z.object({
        date: z.string().describe('Date in YYYY-MM-DD format.'),
        count: z.number().describe('Number of visitors on this date.'),
      })
    )
    .describe('Daily visitor counts.'),
  hourlyVisitCounts: z
    .array(
      z.object({
        hour: z
          .string()
          .describe(
            'Hour range in HH:00-HH:00 format (e.g., "09:00-10:00").'
          ),
        count: z
          .number()
          .describe('Number of visitors during this hour range.'),
      })
    )
    .describe('Hourly visitor counts.'),
  purposeCounts: z
    .array(
      z.object({
        purpose: z
          .string()
          .describe(
            'Purpose of visit (e.g., "reading books", "research in thesis").'
          ),
        count: z.number().describe('Number of visits for this purpose.'),
      })
    )
    .describe('Counts for each visit purpose.'),
});
export type AdminTrendInsightsInput = z.infer<
  typeof AdminTrendInsightsInputSchema
>;

const AdminTrendInsightsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A natural language summary of the visitor statistics, including trends, peak hours, and common visit purposes.'
    ),
});
export type AdminTrendInsightsOutput = z.infer<
  typeof AdminTrendInsightsOutputSchema
>;

export async function adminTrendInsights(
  input: AdminTrendInsightsInput
): Promise<AdminTrendInsightsOutput> {
  return adminTrendInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminTrendInsightsPrompt',
  input: { schema: AdminTrendInsightsInputSchema },
  output: { schema: AdminTrendInsightsOutputSchema },
  prompt: `You are an AI assistant specialized in analyzing library usage data. Your task is to provide a comprehensive natural language summary of the provided visitor statistics.

Focus on identifying:
1.  **Overall Trends**: Are there any noticeable patterns in visitor numbers over the specified period?
2.  **Peak Hours**: What are the busiest times of the day for the library?
3.  **Common Visit Purposes**: Which activities are most popular among visitors?

The statistics cover the period: {{{customDateRange}}}

**Daily Visitor Counts:**
{{#if dailyVisitorCounts}}
  {{#each dailyVisitorCounts}}
    - {{date}}: {{count}} visitors
  {{/each}}
{{else}}
  No daily visitor data available.
{{/if}}

**Hourly Visit Counts:**
{{#if hourlyVisitCounts}}
  {{#each hourlyVisitCounts}}
    - {{hour}}: {{count}} visitors
  {{/each}}
{{else}}
  No hourly visitor data available.
{{/if}}

**Visit Purpose Counts:**
{{#if purposeCounts}}
  {{#each purposeCounts}}
    - {{purpose}}: {{count}} visits
  {{/each}}
{{else}}
  No visit purpose data available.
{{/if}}

Please provide a concise and insightful summary based on the data above.`,
});

const adminTrendInsightsFlow = ai.defineFlow(
  {
    name: 'adminTrendInsightsFlow',
    inputSchema: AdminTrendInsightsInputSchema,
    outputSchema: AdminTrendInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
