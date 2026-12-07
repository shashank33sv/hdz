import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

interface DetectRequestBody {
  imageBase64?: string;
  mimeType?: string;
  customApiKey?: string;
}

interface RawGeminiHazard {
  id?: string;
  title?: string;
  category?: string;
  ehsType?: string;
  severity?: string;
  confidence?: number;
  isoOshaCode?: string;
  description?: string;
  correctiveAction?: string;
  box_2d?: number[];
}

function normalizeEhsType(
  value?: string
): "Unsafe Condition" | "Unsafe Act" | "Near Miss" {
  const lower = (value ?? "").toLowerCase();
  if (lower.includes("act")) return "Unsafe Act";
  if (lower.includes("near")) return "Near Miss";
  return "Unsafe Condition";
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function normalizeSeverity(value?: string): "Critical" | "High" | "Medium" {
  if (value === "Critical" || value === "High" || value === "Medium") {
    return value;
  }
  const lower = (value ?? "").toLowerCase();
  if (lower.includes("crit")) return "Critical";
  if (lower.includes("high")) return "High";
  return "Medium";
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as DetectRequestBody;
    const { imageBase64, mimeType, customApiKey } = body;

    if (!imageBase64 || !mimeType) {
      return NextResponse.json(
        { error: "Missing imageBase64 or mimeType in request body." },
        { status: 400 }
      );
    }

    const apiKey = (
      process.env.GEMINI_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
      customApiKey ||
      ""
    ).trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Gemini API key not configured. Enter your Gemini API key in the top bar or set GEMINI_API_KEY in .env.local.",
        },
        { status: 400 }
      );
    }

    const cleanBase64 = imageBase64.includes(",")
      ? imageBase64.split(",")[1]
      : imageBase64;

    const ai = new GoogleGenAI({ apiKey });

    const prompt =
      "Analyze this workplace, warehouse, or factory image (including illustrated safety training scenes) and detect ALL safety hazards and OSHA/ISO violations—such as blocked fire exits, workers riding on forklift forks, ladders placed on unstable pallets, overloaded or vision-blocking manual lifting, unguarded machinery, trailing cables/trip hazards, chemical/oil spills, climbing storage racks, broken glass, distracted phone use in active vehicle zones, and missing PPE. Classify EVERY hazard into one of three EHS types (ehsType): 'Unsafe Condition' (physical/equipment/environmental hazard), 'Unsafe Act' (unsafe worker behavior/PPE violation), or 'Near Miss' (imminent close-call / falling or collision risk). Return accurate normalized [ymin, xmin, ymax, xmax] coordinates on a 0 to 1000 scale for every single hazard.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          inlineData: {
            mimeType,
            data: cleanBase64,
          },
        },
        prompt,
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hazards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  category: { type: Type.STRING },
                  ehsType: {
                    type: Type.STRING,
                    enum: ["Unsafe Condition", "Unsafe Act", "Near Miss"],
                  },
                  severity: {
                    type: Type.STRING,
                    enum: ["Critical", "High", "Medium"],
                  },
                  confidence: { type: Type.NUMBER },
                  isoOshaCode: { type: Type.STRING },
                  description: { type: Type.STRING },
                  correctiveAction: { type: Type.STRING },
                  box_2d: {
                    type: Type.ARRAY,
                    items: { type: Type.INTEGER },
                  },
                },
                required: [
                  "id",
                  "title",
                  "category",
                  "ehsType",
                  "severity",
                  "confidence",
                  "isoOshaCode",
                  "description",
                  "correctiveAction",
                  "box_2d",
                ],
              },
            },
          },
          required: ["hazards"],
        },
      },
    });

    const rawText = response.text;
    if (!rawText) {
      return NextResponse.json(
        { error: "Gemini returned an empty response." },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(rawText) as { hazards?: RawGeminiHazard[] };
    const rawHazards = Array.isArray(parsed?.hazards) ? parsed.hazards : [];

    const hazards = rawHazards
      .filter((item) => Array.isArray(item.box_2d) && item.box_2d.length === 4)
      .map((item, idx) => {
        const [rawYmin, rawXmin, rawYmax, rawXmax] = item.box_2d as number[];
        const ymin = Math.round(clamp(rawYmin, 0, 980));
        const xmin = Math.round(clamp(rawXmin, 0, 980));
        const ymax = Math.round(clamp(Math.max(ymin + 20, rawYmax), 20, 1000));
        const xmax = Math.round(clamp(Math.max(xmin + 20, rawXmax), 20, 1000));

        const confidence =
          typeof item.confidence === "number"
            ? Number(clamp(item.confidence, 50, 99.9).toFixed(1))
            : 94.0;

        return {
          id: item.id?.trim() || `HZ-${String(idx + 1).padStart(2, "0")}`,
          title: item.title?.trim() || `Safety Hazard ${idx + 1}`,
          category: item.category?.trim() || "Workplace Safety",
          ehsType: normalizeEhsType(item.ehsType),
          severity: normalizeSeverity(item.severity),
          confidence,
          isoOshaCode: item.isoOshaCode?.trim() || "ISO 45001 / OSHA 1910",
          description:
            item.description?.trim() ||
            "Potential workplace safety violation requiring immediate supervisor review.",
          correctiveAction:
            item.correctiveAction?.trim() ||
            "Isolate hazard area and apply appropriate engineering or PPE controls.",
          box_2d: [ymin, xmin, ymax, xmax] as [number, number, number, number],
        };
      });

    return NextResponse.json({ hazards });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to detect hazards with Gemini.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
