import React, { useState, useEffect } from 'react';
import { Search, Filter, Download, Building, Loader2, X, Globe, Phone, Mail, ExternalLink, Map as MapIcon, HardHat, FileCheck, ShieldCheck, TreePine, User, MessageCircle, Linkedin, PhoneOutgoing, ChevronRight } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Project } from '../types';
import { CITIES, PROJECT_TYPES, PROJECT_STATUSES, TILE_TYPES } from '../constants';
import ProjectCard from './ProjectCard';
import PropertyViewer from './PropertyViewer';
import { searchProjects, SearchOptions } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedTile, setSelectedTile] = useState('All Tiles');
  const [selectedStatus, setSelectedStatus] = useState('All Phases');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDeepSearch, setIsDeepSearch] = useState(true); // Default to true to satisfy user's immediate request

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleSearch = async () => {
    setLoading(true);
    
    const options: SearchOptions = {
      query: isDeepSearch 
        ? "Residential, Commercial, Institutional, and Government projects under construction 2026-2027 window for tile finishing, syncing LGU portals, DHSUD LTS, and DPWH infrastructure pipelines" 
        : "Latest construction projects in Metro Manila & Luzon needing tiles",
      city: selectedCity === 'All Cities' ? undefined : selectedCity,
      type: selectedType === 'All Types' ? undefined : selectedType,
      tileType: selectedTile === 'All Tiles' ? undefined : selectedTile,
      status: selectedStatus === 'All Phases' ? undefined : selectedStatus,
    };

    const results = await searchProjects(options);
    setProjects(results);
    setLoading(false);
  };

  useEffect(() => {
    handleSearch();
  }, [selectedCity, selectedType, selectedTile, selectedStatus, isDeepSearch]);

  const exportToExcel = () => {
    const dataToExport = projects.map(p => ({
      'Project ID': p.id,
      'Project Name': p.name,
      'City/Municipality': p.city,
      'Sector Type': p.type,
      'Milestone Status': p.status,
      'Site Address': p.address,
      'Latitude': p.coordinates.lat,
      'Longitude': p.coordinates.lng,
      'Turnover Target': p.turnoverYear || 'N/A',
      'Contractor Identity': p.contractor,
      'Tile Material Spec': p.tileType,
      'Tiles Required (sqm)': p.tilesNeeded,
      'Lead Value (PHP)': p.budget,
      'Regulatory Source': p.dataSource || 'Official LGU Registry',
      'Lead Description': p.description,
      'Zoning Classification': p.zoning.classification,
      'EIS Status': p.environmentalImpact.status,
      'Permits Linked': p.permits.map(perm => `${perm.type}: ${perm.number}`).join(' | '),
      'Account Liaison': p.projectManager.name,
      'Liaison Role': p.projectManager.role,
      'Primary Email': p.projectManager.email,
      'Direct Phone': p.projectManager.phone,
      'WhatsApp Secure': p.projectManager.whatsapp || '',
      'Viber Reach': p.projectManager.viber || '',
      'LinkedIn Profile': p.projectManager.linkedin || ''
    }));

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Lead_Intelligence");
    XLSX.writeFile(wb, `888Team_LeadReport_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const manilaCities = CITIES.filter(c => c.region === 'Metro Manila');
  const luzonCities = CITIES.filter(c => c.region === 'Luzon');

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Sidebar - Desktop Only */}
      <aside className="fixed left-0 top-0 h-full w-72 bg-white border-r border-zinc-100 hidden lg:flex flex-col z-10 shadow-[2px_0_12px_rgba(0,0,0,0.01)] transition-all duration-500">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white shadow-[0_8px_16px_-4px_rgba(0,0,0,0.2)] transition-transform hover:scale-105">
              <Building className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-[13px] tracking-[0.15em] text-zinc-900 uppercase leading-none mb-1">888 Team</span>
              <span className="font-bold text-[9px] tracking-[0.3em] text-zinc-400 uppercase leading-none">Ortigas Portal</span>
            </div>
          </div>
          
          <nav className="space-y-2">
            <p className="text-[10px] uppercase font-bold text-zinc-400 mb-4 px-1 tracking-widest leading-none opacity-60">Intelligence Pipeline</p>
            <a href="#" className="flex items-center gap-3 px-4 py-3.5 text-[11px] font-bold text-zinc-900 bg-zinc-50 border border-zinc-100 rounded-2xl transition-all hover:bg-zinc-100">
              <Building className="w-4 h-4 text-zinc-400" />
              LGU Portals
            </a>
            <div className="pt-2">
              <button 
                onClick={() => setIsDeepSearch(!isDeepSearch)}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-[0.15em] transition-all duration-300 border",
                  isDeepSearch 
                    ? "bg-zinc-950 text-white border-zinc-950 shadow-xl shadow-zinc-900/20" 
                    : "bg-white text-zinc-400 border-zinc-100 hover:border-zinc-200"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className={cn("w-4 h-4 transition-all duration-500", isDeepSearch && "text-emerald-400 scale-110")} />
                  Govt Deep Sync
                </div>
                {isDeepSearch && <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.5)]" />}
              </button>
            </div>
            
            <div className="pt-10 space-y-8">
              <div>
                <label className="text-[9px] uppercase font-black text-zinc-400 mb-3 px-px tracking-[0.2em] block leading-none opacity-70">Sector Focus</label>
                <div className="relative group">
                  <select 
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-2xl px-4 py-3 text-[11px] font-bold text-zinc-700 outline-none focus:ring-4 focus:ring-zinc-900/5 transition-all cursor-pointer appearance-none shadow-sm group-hover:border-zinc-300"
                  >
                    <option>All Types</option>
                    {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-300 pointer-events-none group-hover:text-zinc-500 transition-colors rotate-90" />
                </div>
              </div>

              <div>
                <label className="text-[9px] uppercase font-black text-zinc-400 mb-3 px-px tracking-[0.2em] block leading-none opacity-70">Tile Specification</label>
                <div className="relative group">
                  <select 
                    value={selectedTile}
                    onChange={(e) => setSelectedTile(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-2xl px-4 py-3 text-[11px] font-bold text-zinc-700 outline-none focus:ring-4 focus:ring-zinc-900/5 transition-all cursor-pointer appearance-none shadow-sm group-hover:border-zinc-300"
                  >
                    <option>All Tiles</option>
                    {TILE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-300 pointer-events-none group-hover:text-zinc-500 transition-colors rotate-90" />
                </div>
              </div>

              <div>
                <label className="text-[9px] uppercase font-black text-zinc-400 mb-3 px-px tracking-[0.2em] block leading-none opacity-70">Project Milestone</label>
                <div className="relative group">
                  <select 
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-2xl px-4 py-3 text-[11px] font-bold text-zinc-700 outline-none focus:ring-4 focus:ring-zinc-900/5 transition-all cursor-pointer appearance-none shadow-sm group-hover:border-zinc-300"
                  >
                    <option>All Phases</option>
                    {PROJECT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-300 pointer-events-none group-hover:text-zinc-500 transition-colors rotate-90" />
                </div>
              </div>
            </div>
            
            <p className="text-[10px] uppercase font-black text-zinc-400 mt-14 mb-4 px-1 tracking-[0.2em] block leading-none opacity-70">Systems</p>
            <button 
              onClick={exportToExcel}
              className="group flex items-center gap-3 px-4 py-3.5 text-[11px] font-bold text-zinc-500 hover:text-zinc-900 bg-transparent hover:bg-zinc-50 rounded-2xl transition-all w-full text-left border border-transparent hover:border-zinc-100"
            >
              <Download className="w-4 h-4 text-zinc-300 group-hover:text-zinc-900 transition-colors" />
              Intelligence Report
            </button>
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-zinc-50 bg-zinc-50/50">
          <div className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 leading-none">In Pipeline</p>
                <p className="text-4xl font-black text-zinc-900 tabular-nums leading-none tracking-tighter">{projects.length}</p>
              </div>
              <div className="w-10 h-1 bg-zinc-100 rounded-full" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 p-0">
        <header className="mb-14">
          <div className="relative h-[420px] w-full overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1518176259641-0f8a4ec410f9?auto=format&fit=crop&q=80&w=2500" 
              alt="Modern Metro Manila Skyline" 
              className="w-full h-full object-cover brightness-[0.75] group-hover:scale-105 transition-transform duration-[3000ms] ease-out"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F8F8] via-transparent to-black/20" />
            <div className="absolute inset-x-0 bottom-0 px-6 lg:px-14 pb-14">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1.5 h-6 bg-blue-600 rounded-full animate-pulse" />
                  <span className="px-4 py-1.5 bg-white/10 backdrop-blur-xl rounded-full text-[10px] font-black text-white uppercase tracking-[0.3em] border border-white/20">Active Intelligence: Luzon Corridor</span>
                </div>
                <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter leading-none mb-6">Regional Lead<br />Intelligence</h2>
                <div className="flex items-center gap-6">
                  <p className="text-zinc-300 text-[11px] font-black uppercase tracking-[0.4em] opacity-80">Tile Express Shop • 888 Strategic Unit</p>
                  <div className="h-px w-24 bg-white/20" />
                  <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">{new Date().getFullYear()} Strategy Layer</p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 lg:px-14 mt-16">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-zinc-200/60">
              <div>
                <p className="text-[11px] font-black text-blue-600 uppercase tracking-[0.4em] mb-4 leading-none flex items-center gap-3">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                  </span>
                  Command Center
                </p>
                <h1 className="text-5xl font-black text-zinc-950 tracking-tight leading-[0.95] max-w-2xl">
                  888 Team Ortigas<br />
                  <span className="text-zinc-400 italic font-medium tracking-normal text-4xl">Portal Expansion Hub</span>
                </h1>
              </div>
              <div className="flex flex-col items-end gap-5">
                <div className="text-right">
                  <p className="text-[11px] text-zinc-400 font-bold tracking-widest uppercase mb-2 opacity-60">Database Synchronization</p>
                  <p className="text-[10px] font-mono font-bold text-zinc-800 bg-white border border-zinc-200 px-4 py-2 rounded-2xl shadow-sm">
                    {new Date().toLocaleTimeString()} • {new Date().toLocaleDateString()}
                  </p>
                </div>
                <button 
                  onClick={exportToExcel}
                  className="flex items-center gap-3 px-7 py-3.5 bg-zinc-950 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-900/40 active:scale-95 group"
                >
                  <Download className="w-4.5 h-4.5 transition-transform group-hover:-translate-y-0.5" />
                  Export Lead Dossier
                </button>
              </div>
            </div>
          </div>

          <div className="px-6 lg:px-14 mt-14 max-w-7xl mx-auto">
             <div className="flex flex-col gap-8">
              <div className="space-y-3">
                <label className="text-[9px] font-black text-blue-500 uppercase tracking-[0.25em] pl-1">Metro Manila Portals</label>
                <div className="flex flex-wrap gap-2.5">
                  {manilaCities.map(city => (
                    <button 
                      key={city.name}
                      onClick={() => setSelectedCity(city.name)}
                      className={cn(
                        "px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 border shadow-sm",
                        selectedCity === city.name 
                          ? "bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-600/20 scale-105" 
                          : "bg-white text-blue-600 border-blue-100 hover:border-blue-300 hover:bg-blue-50/30"
                      )}
                    >
                      {city.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[9px] font-black text-red-500 uppercase tracking-[0.25em] pl-1">Luzon Expansion Zones</label>
                <div className="flex flex-wrap gap-2.5">
                  {luzonCities.map(city => (
                    <button 
                      key={city.name}
                      onClick={() => setSelectedCity(city.name)}
                      className={cn(
                        "px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 border shadow-sm",
                        selectedCity === city.name 
                          ? "bg-red-600 text-white border-red-600 shadow-xl shadow-red-600/20 scale-105" 
                          : "bg-white text-red-600 border-red-100 hover:border-red-300 hover:bg-red-50/30"
                      )}
                    >
                      {city.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <div className="relative mb-10">
              <div className="w-24 h-24 border-[3px] border-zinc-100 border-t-zinc-900 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck className="w-10 h-10 text-zinc-900 animate-pulse opacity-20" />
              </div>
            </div>
            <div className="text-center space-y-3">
              <h3 className="text-[11px] font-bold text-zinc-900 uppercase tracking-[0.3em] leading-none">LGU Intelligence Scanning</h3>
              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest leading-relaxed max-w-sm mx-auto opacity-80">
                Synchronizing DHSUD, DPWH & Local Govt Registries • 2026-2027 Project Pipeline
              </p>
              <div className="flex items-center justify-center gap-2 pt-6">
                <span className="w-1.5 h-1.5 bg-zinc-900 rounded-full animate-bounce [animation-delay:-0.3s] opacity-20"></span>
                <span className="w-1.5 h-1.5 bg-zinc-900 rounded-full animate-bounce [animation-delay:-0.15s] opacity-40"></span>
                <span className="w-1.5 h-1.5 bg-zinc-900 rounded-full animate-bounce opacity-60"></span>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
              {projects.map(project => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  onClick={handleProjectClick} 
                />
              ))}
              {projects.length === 0 && !loading && (
                <div className="col-span-full py-32 text-center bg-white border border-zinc-100 rounded-3xl shadow-sm">
                  <p className="text-zinc-300 text-[11px] font-bold uppercase tracking-[0.2em]">No Intelligence matches criteria</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              className="relative bg-white w-full max-w-5xl max-h-[92vh] overflow-hidden rounded-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] flex flex-col"
            >
              <div className="p-8 border-b border-zinc-100 flex justify-between items-center shrink-0">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{selectedProject.type}</span>
                    <span className="w-1 h-1 bg-zinc-200 rounded-full" />
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{selectedProject.status}</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-zinc-950 tracking-tight">{selectedProject.name}</h2>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-zinc-50 rounded-xl transition-colors text-zinc-400 hover:text-zinc-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
                  <div className="lg:col-span-8 space-y-14">
                    {/* Visual Interface */}
                    <section>
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6 leading-none">Geographic Intelligence</h3>
                      <PropertyViewer 
                        address={selectedProject.address} 
                        coordinates={selectedProject.coordinates} 
                      />
                    </section>

                    {/* Description */}
                    <section>
                       <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6 leading-none">Regulatory Lead Details</h3>
                       <div className="text-zinc-600 leading-relaxed text-[13px] font-medium">
                         {selectedProject.description}
                       </div>
                       {selectedProject.dataSource && (
                         <div className="mt-10 pt-8 border-t border-zinc-100 flex items-center gap-4">
                           <div className="p-2.5 bg-zinc-900 rounded-xl shadow-sm">
                             <FileCheck className="w-4.5 h-4.5 text-white" />
                           </div>
                           <div>
                             <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest leading-none mb-1.5">Official Source</p>
                             <p className="text-xs font-black text-zinc-900 leading-none">{selectedProject.dataSource}</p>
                           </div>
                         </div>
                       )}
                    </section>

                    {/* Legal */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <div className="space-y-5">
                         <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 leading-none">Certifications</h4>
                         <div className="bg-zinc-50 rounded-2xl p-7 space-y-5 border border-zinc-100">
                           {selectedProject.permits.map(permit => (
                              <div key={permit.number} className="flex justify-between items-center text-[11px] font-bold">
                                <span className="text-zinc-400 uppercase tracking-tight">{permit.type}</span>
                                <span className="font-mono text-zinc-900">{permit.number}</span>
                              </div>
                            ))}
                         </div>
                       </div>
                       <div className="space-y-5">
                         <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 leading-none">Security & Zoning</h4>
                         <div className="bg-zinc-50 rounded-2xl p-7 space-y-3 border border-zinc-100">
                            <p className="text-xs font-bold text-zinc-900">{selectedProject.zoning.classification}</p>
                            <p className="text-[11px] text-zinc-500 font-medium leading-relaxed italic">{selectedProject.zoning.description}</p>
                            <div className="pt-4 mt-4 border-t border-zinc-200">
                               <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">EIS STATUS: <span className="text-emerald-600 ml-2">VERIFIED {selectedProject.environmentalImpact.status}</span></p>
                            </div>
                         </div>
                       </div>
                    </section>
                  </div>

                  <aside className="lg:col-span-4 space-y-10">
                    {/* Metrics Sidebar Card */}
                    <div className="bg-zinc-950 rounded-2xl p-8 text-white shadow-xl shadow-zinc-900/20">
                      <div className="space-y-10">
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-zinc-500 mb-3 leading-none">Lead Projection</p>
                          <div className="text-4xl font-extrabold tracking-tighter mb-2 tabular-nums">₱{(selectedProject.budget/1000000).toFixed(1)}M</div>
                          <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Estimated Value</p>
                        </div>
                        <div className="flex justify-between items-end border-t border-zinc-800 pt-10">
                           <div>
                             <p className="text-[22px] font-extrabold leading-none mb-1 tabular-nums italic text-zinc-100">{selectedProject.tilesNeeded.toLocaleString()}</p>
                             <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">SQM REQ.</p>
                           </div>
                           <div className="text-right">
                             <p className="text-[12px] font-bold leading-none mb-1 text-zinc-100 uppercase tracking-tighter">{selectedProject.tileType}</p>
                             <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">Material</p>
                           </div>
                        </div>
                      </div>
                    </div>

                    {/* PM Contact */}
                    <div className="border border-zinc-100 rounded-2xl p-8 bg-zinc-50/30">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-8 leading-none">Account Liaison</h4>
                      <div className="space-y-8">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center shrink-0 border border-zinc-200">
                            <User className="w-5 h-5 text-zinc-900 opacity-40" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-zinc-950 mb-1">{selectedProject.projectManager.name}</p>
                            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{selectedProject.projectManager.role}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2.5">
                          <a 
                            href={`mailto:${selectedProject.projectManager.email}`} 
                            className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-zinc-950 text-white rounded-xl text-xs font-bold hover:bg-zinc-800 transition-all shadow-md shadow-zinc-900/10"
                          >
                            <Mail className="w-4 h-4" /> Priority Contact
                          </a>
                          
                          <a 
                            href={`tel:${selectedProject.projectManager.phone}`} 
                            className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-white text-zinc-600 rounded-xl text-xs font-bold hover:bg-zinc-50 transition-all border border-zinc-200"
                          >
                            <Phone className="w-4 h-4" /> Immediate Dial
                          </a>
                        </div>

                        <div className="pt-6 mt-6 border-t border-slate-50">
                           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-2">Prime Contractor</p>
                           <p className="text-xs font-bold text-slate-900 leading-tight">{selectedProject.contractor}</p>
                        </div>
                      </div>
                    </div>

                    {/* PM Digital Reach */}
                    {(selectedProject.projectManager.whatsapp || selectedProject.projectManager.viber || selectedProject.projectManager.linkedin) && (
                      <div className="border border-slate-100 rounded-xl p-8">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6">Direct Reach</h4>
                        <div className="space-y-2">
                          {selectedProject.projectManager.whatsapp && (
                            <a 
                              href={`https://wa.me/${selectedProject.projectManager.whatsapp.replace(/\D/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between px-4 py-3 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-all border border-emerald-100"
                            >
                              <div className="flex items-center gap-3">
                                <MessageCircle className="w-4 h-4" />
                                WhatsApp Chat
                              </div>
                              <ExternalLink className="w-3 h-3 opacity-50" />
                            </a>
                          )}
                          {selectedProject.projectManager.viber && (
                            <a 
                              href={`viber://chat?number=${selectedProject.projectManager.viber.replace(/\D/g, '')}`}
                              className="flex items-center justify-between px-4 py-3 bg-purple-50 text-purple-700 rounded-lg text-xs font-bold hover:bg-purple-100 transition-all border border-purple-100"
                            >
                              <div className="flex items-center gap-3">
                                <PhoneOutgoing className="w-4 h-4" />
                                Viber Message
                              </div>
                              <ExternalLink className="w-3 h-3 opacity-50" />
                            </a>
                          )}
                          {selectedProject.projectManager.linkedin && (
                            <a 
                              href={selectedProject.projectManager.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold hover:bg-blue-100 transition-all border border-blue-100"
                            >
                              <div className="flex items-center gap-3">
                                <Linkedin className="w-4 h-4" />
                                LinkedIn Profile
                              </div>
                              <ExternalLink className="w-3 h-3 opacity-50" />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </aside>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
