"use server";

import {
  smartIncomeForecasting,
  type SmartIncomeForecastingInput,
  type SmartIncomeForecastingOutput
} from "@/ai/flows/smart-income-forecasting";

export async function getIncomeForecast(input: SmartIncomeForecastingInput): Promise<{
    success: boolean;
    data?: SmartIncomeForecastingOutput;
    error?: string;
}> {
  try {
    // Basic validation
    if (!input.game || !input.subscriptionPeriod || !input.casinoId || !input.casino) {
        throw new Error("Invalid input for income forecast.");
    }
    const result = await smartIncomeForecasting(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error in getIncomeForecast:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, error: `Failed to get forecast: ${errorMessage}` };
  }
}
