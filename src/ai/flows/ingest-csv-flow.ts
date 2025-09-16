'use server';
/**
 * @fileOverview An AI flow for ingesting and parsing CSV data.
 *
 * - ingestCsvData - A function that handles the CSV parsing process.
 * - IngestCsvInput - The input type for the ingestCsvData function.
 * - IngestCsvOutput - The return type for the ingestCsvData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const IngestCsvInputSchema = z.object({
  csvData: z.string().describe('The full content of the CSV file as a string.'),
  dataType: z.enum(['student', 'company']).describe("The type of data being ingested, which determines the expected structure."),
});
export type IngestCsvInput = z.infer<typeof IngestCsvInputSchema>;

export const IngestCsvOutputSchema = z.object({
  success: z.boolean().describe('Whether the CSV was ingested successfully.'),
  message: z.string().describe('A summary of the ingestion result.'),
  recordCount: z.number().describe('The number of records processed.'),
  jsonData: z.string().optional().describe('The parsed data in JSON format as a string.'),
});
export type IngestCsvOutput = z.infer<typeof IngestCsvOutputSchema>;


const ingestCsvPrompt = ai.definePrompt({
    name: 'ingestCsvPrompt',
    input: { schema: IngestCsvInputSchema },
    output: { schema: IngestCsvOutputSchema },
    prompt: `You are an expert data processor. Your task is to parse the provided CSV data and convert it into a structured JSON array. The structure of the JSON depends on the specified data type.

Data Type: {{{dataType}}}
CSV Data:
{{{csvData}}}

---

If the dataType is 'student', the JSON objects in the array should conform to this structure:
{ "id": "stu-001", "name": "John Doe", "email": "john.doe@example.com", "skills": ["skill1", "skill2"] }

If the dataType is 'company', the JSON objects in the array should conform to this structure:
{ "id": "comp-001", "name": "Innovate LLC", "industry": "Technology" }

Analyze the CSV content and generate a JSON string.
- If parsing is successful, set 'success' to true, count the number of records, and include the JSON data in the 'jsonData' field. The message should be "Successfully parsed X records."
- If the CSV is empty or invalid, set 'success' to false and provide a helpful error message.
`,
});

const ingestCsvFlow = ai.defineFlow(
  {
    name: 'ingestCsvFlow',
    inputSchema: IngestCsvInputSchema,
    outputSchema: IngestCsvOutputSchema,
  },
  async (input) => {
    const { output } = await ingestCsvPrompt(input);
    if (!output) {
      return {
        success: false,
        message: 'Failed to get a response from the AI model.',
        recordCount: 0,
      };
    }
    return output;
  }
);

export async function ingestCsvData(input: IngestCsvInput): Promise<IngestCsvOutput> {
  return await ingestCsvFlow(input);
}
