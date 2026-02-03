import { supabase } from '@/lib/supabase/client';
import { Subject, Competency } from '@/types/database';
import GrowthBar from '@/components/dashboard/GrowthBar';
import Link from 'next/link';
import { GraduationCap, BookOpen, Calculator, Globe, Atom, Cpu, Palette, Music, Languages, Trophy } from 'lucide-react';

const iconMap: { [key: string]: any } = {
    'Mathématiques': Calculator,
    'Français': BookOpen,
    'Histoire-Géographie': Globe,
    'Physique-Chimie': Atom,
    'SVT': GraduationCap,
    'Technologie': Cpu,
    'Arts Plastiques': Palette,
    'Éducation Musicale': Music,
    'Espagnol LV2': Languages,
    'EPS': Trophy,
};

export default async function DashboardPage() {
    const { data: subjects, error } = await supabase
        .from('subjects')
        .select(`
      *,
      competencies (*)
    `)
        .order('name');

    if (error) {
        return <div className="p-8 text-red-500">Erreur lors du chargement du jardin : {error.message}</div>;
    }

    return (
        <main className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Mon Jardin de Compétences</h1>
                    <p className="text-slate-600">Cultive tes savoirs et fais fleurir ton bulletin !</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {subjects?.map((subject: Subject) => {
                        const Icon = iconMap[subject.name] || BookOpen;
                        return (
                            <div
                                key={subject.id}
                                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-slate-50 rounded-xl">
                                        <Icon className="w-6 h-6 text-slate-700" />
                                    </div>
                                    <h2 className="text-xl font-semibold text-slate-800">{subject.name}</h2>
                                </div>

                                <div className="space-y-6">
                                    {subject.competencies?.map((comp: Competency) => (
                                        <Link
                                            key={comp.id}
                                            href={`/session/${comp.id}?subject=${subject.name}&competency=${comp.name}`}
                                            className="block group cursor-pointer"
                                        >
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-medium text-slate-600 group-hover:text-emerald-600 transition-colors">
                                                    {comp.name}
                                                </span>
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${comp.status === 'DARK_GREEN' ? 'bg-emerald-100 text-emerald-800' :
                                                    comp.status === 'LIGHT_GREEN' ? 'bg-green-100 text-green-800' :
                                                        comp.status === 'YELLOW' ? 'bg-amber-100 text-amber-800' :
                                                            'bg-red-100 text-red-800'
                                                    }`}>
                                                    {comp.status.replace('_', ' ')}
                                                </span>
                                            </div>
                                            <GrowthBar level={comp.status} />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </main>
    );
}
