import React from 'react';
import { Building2, MapPin, User, FileText, ChevronRight, HardHat, Layers, Phone, Mail, MessageCircle, Linkedin, Globe } from 'lucide-react';
import { Project } from '../types';
import { motion } from 'motion/react';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white border border-zinc-100 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.08)] transition-all cursor-pointer overflow-hidden flex flex-col group relative"
      onClick={() => onClick(project)}
    >
      <div className="p-7 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <div className="flex flex-col gap-2">
            <div className={`px-4 py-1.5 rounded-xl text-[9px] font-black tracking-[0.1em] uppercase border inline-block w-fit transition-colors ${
              project.type === 'Commercial' ? 'bg-amber-50 text-amber-600 border-amber-100' :
              project.type === 'Residential' ? 'bg-zinc-900 text-white border-zinc-900 shadow-lg shadow-zinc-900/20' :
              project.type === 'Institutional' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
              project.type === 'Government' ? 'bg-rose-50 text-rose-600 border-rose-100' :
              'bg-zinc-50 text-zinc-600 border-zinc-100'
            }`}>
              {project.type}
            </div>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="w-10 h-10 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-300 group-hover:text-zinc-950 group-hover:bg-zinc-100 group-hover:shadow-md transition-all duration-300">
              <ChevronRight className="w-5 h-5" />
            </div>
            {project.turnoverYear && (
              <div className="text-[10px] font-black text-zinc-400 tracking-[0.2em] opacity-60">
                FY{project.turnoverYear}
              </div>
            )}
          </div>
        </div>

        <h3 className="text-[19px] font-black text-zinc-950 mb-4 leading-[1.25] line-clamp-2 min-h-[3.2rem] tracking-tight group-hover:text-zinc-600 transition-colors">{project.name}</h3>
        
        <div className="space-y-4 mb-8">
          <div className="flex items-center text-[11px] text-zinc-500 font-bold tracking-[0.15em] uppercase">
            <MapPin className="w-4 h-4 mr-3 shrink-0 text-zinc-200" />
            <span className="truncate">{project.city}</span>
          </div>
          <div className="flex items-center text-[11px] text-zinc-500 font-bold tracking-[0.15em] uppercase">
            <Layers className="w-4 h-4 mr-3 shrink-0 text-zinc-200" />
            <span className="truncate">{project.tilesNeeded.toLocaleString()} SQM REQ.</span>
          </div>
        </div>

        <div className="mt-auto pt-8 border-t border-zinc-50">
          <div className="space-y-6">
            <div>
              <p className="text-[8px] font-black text-zinc-300 uppercase tracking-[0.3em] mb-3 leading-none">CONTRACTOR_IDENTITY</p>
              <div className="flex items-center text-[12px] font-black text-zinc-900 tracking-tight">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-900 mr-3 opacity-20" />
                <span className="line-clamp-1">{project.contractor}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-zinc-950 flex items-center justify-center mr-4 text-[12px] font-black text-white uppercase shrink-0 shadow-xl shadow-zinc-950/20 group-hover:scale-110 transition-transform duration-500">
                  {project.projectManager.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-black text-zinc-950 leading-none mb-2 truncate tracking-tight">{project.projectManager.name}</p>
                  <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-[0.2em] truncate leading-none opacity-80">{project.projectManager.role}</p>
                </div>
              </div>
              
              <div className="flex gap-2 items-center ml-4">
                <a 
                  href={`mailto:${project.projectManager.email}`}
                  onClick={(e) => e.stopPropagation()}
                  className="w-10 h-10 flex items-center justify-center rounded-2xl bg-zinc-50 text-zinc-400 hover:text-zinc-950 hover:bg-white hover:shadow-xl hover:border-zinc-200 transition-all border border-zinc-50"
                  title="Secure Signal"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
