'use server';
/**
 * @fileOverview An AI agent that forecasts potential income based on the selected game and subscription period.
 *
 * - smartIncomeForecasting - A function that handles the income forecasting process.
 * - SmartIncomeForecastingInput - The input type for the smartIncomeForecasting function.
 * - SmartIncomeForecastingOutput - The return type for the smartIncomeForecasting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartIncomeForecastingInputSchema = z.object({
  game: z.enum(['apples', 'crash']).describe('The selected game (apples or crash).'),
  subscriptionPeriod: z.enum(['1hour', '2hours']).describe('The selected subscription period (1hour or 2hours).'),
  casinoId: z.string().describe('The casino ID.'),
  casino: z.enum(['1xBet', 'MelBet', 'LineBet']).describe('The selected casino.'),
});
export type SmartIncomeForecastingInput = z.infer<typeof SmartIncomeForecastingInputSchema>;

const SmartIncomeForecastingOutputSchema = z.object({
  expectedIncome: z.number().describe('The forecasted income for the selected game and subscription period.'),
  confidenceLevel: z.string().describe('The confidence level of the forecast (e.g., high, medium, low).'),
  reasons: z.string().describe('The reasons for the projected income'),
});
export type SmartIncomeForecastingOutput = z.infer<typeof SmartIncomeForecastingOutputSchema>;

export async function smartIncomeForecasting(input: SmartIncomeForecastingInput): Promise<SmartIncomeForecastingOutput> {
  return smartIncomeForecastingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartIncomeForecastingPrompt',
  input: {schema: SmartIncomeForecastingInputSchema},
  output: {schema: SmartIncomeForecastingOutputSchema},
  prompt: `You are an expert in predicting income based on game selection and subscription period.

  Based on the selected game: {{game}}, the subscription period: {{subscriptionPeriod}} and the provided casino ID: {{casinoId}} and selected casino: {{casino}}, provide an accurate income forecast.

  Consider factors such as game volatility, historical performance, and subscription duration.

  The output should include the expected income, a confidence level (high, medium, or low), and a brief explanation supporting the prediction.

  Format the output as a JSON object conforming to the following schema:
  ${JSON.stringify(SmartIncomeForecastingOutputSchema.shape, null, 2)}`,
});

const smartIncomeForecastingFlow = ai.defineFlow(
  {
    name: 'smartIncomeForecastingFlow',
    inputSchema: SmartIncomeForecastingInputSchema,
    outputSchema: SmartIncomeForecastingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
