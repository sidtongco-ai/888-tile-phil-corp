import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface SearchOptions {
  query: string;
  city?: string;
  type?: string;
  tileType?: string;
  status?: string;
}

export const searchProjects = async (options: SearchOptions): Promise<Project[]> => {
  const { query, city, type, tileType, status } = options;
  
  const prompt = `
    Search Construction Intelligence across Metro Manila, Central Luzon, South Luzon, and North Luzon targeting "${query}".
    Focus specifically on projects under construction that will need TILE FINISHING in late 2025, 2026, or 2027.
    
    Protocol: LGU/Government Deep Search Sync. 
    Mission: Synthesize high-fidelity leads for Residential, Commercial, Institutional, and Government projects from official regulatory databases (LGU & National Govt) needing tiles in 2026-2027.
    
    Data Integration Strategy:
    1. LGU Construction Permits: Local buildingpermit databases and engineering department registries.
    2. National Regulatory: DHSUD License to Sell (LTS) Registries for residential/real estate development.
    3. Infrastructure Pipelines: DPWH biddings and project trackers for schools, hospitals, and public facilities.
    4. Official Gazettes: Government procurement and development announcements.
    
    Focus: Projects in structural or early finishing phase today according to official filings.
    
    Identify high-priority leads:
    - Residential: Large-scale housing and condominiums with DHSUD registration.
    - Commercial: New offices, retail, and hospitality projects with LGU permits.
    - Institutional/Government: Modernizing schools, public clinics, and civic centers.
    
    Identify major developers and government constructors.
    
    Additional filters:
    ${city ? `- Specific City/LGU: ${city}` : ''}
    ${type ? `- Sector: ${type}` : ''}
    ${tileType ? `- Material Req: ${tileType}` : ''}
    ${status ? `- Milestone: ${status}` : ''}

    Return exactly 8-10 realistic project results in JSON format. Do not return any other text, just the JSON array.
    JSON structure match this interface:
    interface Project {
      id: string; // generate a random ID
      name: string; // The building or project name
      city: string;
      type: 'Residential' | 'Commercial' | 'Institutional' | 'Government';
      status: 'In Planning' | 'Permit Stage' | 'Foundation' | 'Structural' | 'Finishing' | 'Completed';
      address: string;
      coordinates: { lat: number; lng: number };
      projectManager: { name: string; role: string; email: string; phone: string; whatsapp?: string; viber?: string; linkedin?: string; };
      contractor: string;
      tilesNeeded: number; // estimated sqm for 2026-2027 finishing
      tileType: 'Ceramic' | 'Porcelain' | 'Natural Stone' | 'Mixed';
      budget: number; // estimated budget in PHP
      permits: { number: string; type: string; issueDate: string; }[];
      zoning: { classification: string; description: string; };
      environmentalImpact: { status: string; };
      description: string; // Explain WHY this is a key lead based on LGU/Regulatory filings.
      turnoverYear: number; // 2026 or 2027
      dataSource: string; // The primary source (e.g., 'DHSUD LTS #...', 'LGU Permit #...', 'DPWH Project Board')
    }
    
    Ensure the data is high-fidelity and authentic for the Philippines. Provide realistic names and contacts.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return [];
  }
};
