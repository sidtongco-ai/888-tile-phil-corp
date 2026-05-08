
import { CityData } from './types';

export const CITIES: CityData[] = [
  // Metro Manila
  { name: 'Manila', lguPortal: 'https://www.manila.gov.ph', totalProjects: 124, region: 'Metro Manila' },
  { name: 'Quezon City', lguPortal: 'https://quezoncity.gov.ph', totalProjects: 312, region: 'Metro Manila' },
  { name: 'Makati', lguPortal: 'https://www.makati.gov.ph', totalProjects: 156, region: 'Metro Manila' },
  { name: 'Taguig', lguPortal: 'https://www.taguig.gov.ph', totalProjects: 143, region: 'Metro Manila' },
  { name: 'Pasig', lguPortal: 'https://www.pasigcity.gov.ph', totalProjects: 128, region: 'Metro Manila' },
  { name: 'Caloocan', lguPortal: 'https://caloocancity.gov.ph', totalProjects: 85, region: 'Metro Manila' },
  { name: 'Las Piñas', lguPortal: 'https://laspinascity.gov.ph', totalProjects: 45, region: 'Metro Manila' },
  { name: 'Malabon', lguPortal: 'https://malabon.gov.ph', totalProjects: 32, region: 'Metro Manila' },
  { name: 'Mandaluyong', lguPortal: 'https://www.mandaluyong.gov.ph', totalProjects: 78, region: 'Metro Manila' },
  { name: 'Marikina', lguPortal: 'https://marikina.gov.ph', totalProjects: 54, region: 'Metro Manila' },
  { name: 'Muntinlupa', lguPortal: 'https://www.muntinlupa.gov.ph', totalProjects: 67, region: 'Metro Manila' },
  { name: 'Navotas', lguPortal: 'https://navotas.gov.ph', totalProjects: 21, region: 'Metro Manila' },
  { name: 'Parañaque', lguPortal: 'https://paranaquecity.gov.ph', totalProjects: 92, region: 'Metro Manila' },
  { name: 'Pasay', lguPortal: 'https://pasay.gov.ph', totalProjects: 110, region: 'Metro Manila' },
  { name: 'San Juan', lguPortal: 'https://www.sanjuancity.gov.ph', totalProjects: 34, region: 'Metro Manila' },
  { name: 'Valenzuela', lguPortal: 'https://www.valenzuela.gov.ph', totalProjects: 59, region: 'Metro Manila' },
  { name: 'Pateros', lguPortal: 'https://pateros.gov.ph', totalProjects: 12, region: 'Metro Manila' },
  
  // Central Luzon
  { name: 'Angeles City', lguPortal: 'https://angelescity.gov.ph', totalProjects: 88, region: 'Luzon' },
  { name: 'San Fernando (Pampanga)', lguPortal: 'https://cityofsanfernando.gov.ph', totalProjects: 72, region: 'Luzon' },
  { name: 'Cabanatuan', lguPortal: 'https://cabanatuancity.gov.ph', totalProjects: 61, region: 'Luzon' },
  { name: 'Olongapo', lguPortal: 'https://olongapocity.gov.ph', totalProjects: 45, region: 'Luzon' },
  { name: 'Malolos', lguPortal: 'https://maloloscity.gov.ph', totalProjects: 64, region: 'Luzon' },
  { name: 'San Jose del Monte', lguPortal: 'https://csjdm.gov.ph', totalProjects: 55, region: 'Luzon' },
  { name: 'Tarlac City', lguPortal: 'https://tarlaccity.gov.ph', totalProjects: 42, region: 'Luzon' },
  
  // South Luzon
  { name: 'Calamba', lguPortal: 'https://calambacity.gov.ph', totalProjects: 95, region: 'Luzon' },
  { name: 'Santa Rosa', lguPortal: 'https://santarosacity.gov.ph', totalProjects: 112, region: 'Luzon' },
  { name: 'Tagaytay', lguPortal: 'https://tagaytay.gov.ph', totalProjects: 38, region: 'Luzon' },
  { name: 'Batangas City', lguPortal: 'https://batangascity.gov.ph', totalProjects: 81, region: 'Luzon' },
  { name: 'Lipa', lguPortal: 'https://lipa.gov.ph', totalProjects: 67, region: 'Luzon' },
  { name: 'Lucena', lguPortal: 'https://lucenacity.gov.ph', totalProjects: 38, region: 'Luzon' },
  { name: 'Legazpi', lguPortal: 'https://legazpi.gov.ph', totalProjects: 52, region: 'Luzon' },
  
  // North Luzon
  { name: 'Baguio', lguPortal: 'https://baguio.gov.ph', totalProjects: 76, region: 'Luzon' },
  { name: 'San Fernando (La Union)', lguPortal: 'https://sanfernandocity.gov.ph', totalProjects: 41, region: 'Luzon' },
  { name: 'Vigan', lguPortal: 'https://vigancity.gov.ph', totalProjects: 22, region: 'Luzon' },
  { name: 'Laoag', lguPortal: 'https://laoagcity.gov.ph', totalProjects: 35, region: 'Luzon' },
  { name: 'Dagupan', lguPortal: 'https://dagupan.gov.ph', totalProjects: 44, region: 'Luzon' },
  { name: 'Tuguegarao', lguPortal: 'https://tuguegaraocity.gov.ph', totalProjects: 29, region: 'Luzon' },
];

export const PROJECT_TYPES = ['Residential', 'Commercial', 'Institutional', 'Government', 'Infrastructure', 'Renovation'] as const;
export const PROJECT_STATUSES = ['In Planning', 'Permit Stage', 'Foundation', 'Structural', 'Finishing', 'Completed'] as const;
export const TILE_TYPES = ['Ceramic', 'Porcelain', 'Natural Stone', 'Mixed'] as const;
