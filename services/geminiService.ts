import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Option, DetailedPlan, DilemmaContext } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const optionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    options: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
          insight: { type: Type.STRING },
          firstStep: { type: Type.STRING },
        },
        required: ["title", "riskLevel", "insight", "firstStep"],
      },
    },
  },
};

const planSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    feasibilityScore: { type: Type.INTEGER },
    description: { type: Type.STRING },
    phases: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          duration: { type: Type.STRING },
          icon: { type: Type.STRING, description: "Material symbol name e.g. 'rocket_launch'" },
        },
      },
    },
    roadmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          task: { type: Type.STRING },
          description: { type: Type.STRING },
          week: { type: Type.STRING },
        },
      },
    },
    metrics: {
      type: Type.OBJECT,
      properties: {
        costReduction: { type: Type.INTEGER },
        growth: { type: Type.NUMBER },
        happiness: { type: Type.INTEGER },
        efficiency: { type: Type.INTEGER },
      },
    },
    risks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          mitigation: { type: Type.STRING },
          level: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
        },
      },
    },
  },
};

export const generateOptions = async (context: DilemmaContext): Promise<Option[]> => {
  try {
    const prompt = `
      The user is stuck in a binary dilemma (A vs B).
      Dilemma: "${context.description}"
      Constraints: 
      - Budget: ${context.budget || "None"}
      - Time: ${context.timeframe || "None"}
      - Location: ${context.location || "None"}

      Act as a lateral thinking expert. Generate 5-6 distinct "Third Options" (Option C, D, E...) that solve the core underlying needs without accepting the binary premise.
      For each option, provide a title, a risk assessment (Low/Medium/High), a key psychological insight, and an actionable first step.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: optionSchema,
      },
    });

    const data = JSON.parse(response.text || '{"options": []}');
    // Add IDs
    return data.options.map((opt: any, index: number) => ({ ...opt, id: `opt-${index}-${Date.now()}` }));
  } catch (error) {
    console.error("Error generating options:", error);
    // Fallback mock data if API fails or key is missing
    return [
      {
        id: "1",
        title: "The Sabbatical Pivot",
        riskLevel: "Medium",
        insight: "You aren't necessarily tired of the work itself, but the routine and environment.",
        firstStep: "Draft a 3-month leave of absence proposal focusing on upskilling.",
      },
      {
        id: "2",
        title: "The Consultant Shift",
        riskLevel: "High",
        insight: "Transitioning to contract work gives autonomy while retaining financial stability.",
        firstStep: "Calculate your hourly consulting rate and list 3 potential clients.",
      },
      {
        id: "3",
        title: "The Internal Transfer",
        riskLevel: "Low",
        insight: "The friction might be with your specific team, not the company.",
        firstStep: "Identify two other departments and schedule coffee chats.",
      }
    ];
  }
};

export const generateDetailedPlan = async (option: Option, context: DilemmaContext): Promise<DetailedPlan> => {
  try {
    const prompt = `
      Create a detailed implementation plan for this strategy: "${option.title}".
      Context of dilemma: "${context.description}".
      
      The plan should include:
      - Feasibility score (0-100)
      - A 1-sentence description of the strategy.
      - 3 key phases (e.g., Preparation, Execution, Scaling).
      - A 4-step implementation roadmap (weeks 1-5).
      - Success metrics (pick 2 relevant ones like Cost Reduction, Growth, Happiness, etc).
      - 2 potential obstacles/risks and their solutions.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: planSchema,
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error generating plan:", error);
    return {
      feasibilityScore: 85,
      description: "A balanced approach that minimizes risk while maximizing potential upside.",
      phases: [
        { name: "Preparation", duration: "Weeks 1-2", icon: "inventory_2" },
        { name: "Execution", duration: "Weeks 3-6", icon: "rocket_launch" },
        { name: "Scaling", duration: "Month 2+", icon: "trending_up" }
      ],
      roadmap: [
        { task: "Initial Assessment", description: "Audit current resources and gaps.", week: "Week 1" },
        { task: "Resource Allocation", description: "Secure necessary tools and permissions.", week: "Week 2" },
        { task: "Pilot Program", description: "Test the strategy on a small scale.", week: "Week 3" }
      ],
      metrics: { efficiency: 25, happiness: 80 },
      risks: [
        { name: "Burnout", mitigation: "Set strict boundaries.", level: "Medium" },
        { name: "Pushback", mitigation: "Prepare data-backed arguments.", level: "Low" }
      ]
    };
  }
};
