
export interface Contact {
  name: string;
  role: string;
  email: string;
  phone: string;
  whatsapp?: string;
  viber?: string;
  linkedin?: string;
}

export interface Project {
  id: string;
  name: string;
  city: string;
  type: 'Residential' | 'Commercial' | 'Institutional' | 'Government' | 'Infrastructure' | 'Renovation';
  status: 'In Planning' | 'Permit Stage' | 'Foundation' | 'Structural' | 'Finishing' | 'Completed';
  address: string;
  coordinates: { lat: number; lng: number };
  projectManager: Contact;
  contractor: string;
  tilesNeeded: number; // in sqm
  tileType: 'Ceramic' | 'Porcelain' | 'Natural Stone' | 'Mixed';
  budget: number; // in PHP
  permits: {
    number: string;
    type: string;
    issueDate: string;
    url?: string;
  }[];
  zoning: {
    classification: string;
    description: string;
  };
  environmentalImpact: {
    status: string;
    reportUrl?: string;
  };
  description: string;
  satelliteVerified?: boolean;
  turnoverYear?: number;
  dataSource?: string;
}

export interface CityData {
  name: string;
  lguPortal: string;
  totalProjects: number;
  region: 'Metro Manila' | 'Luzon';
}
