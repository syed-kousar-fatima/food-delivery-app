import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Award, DollarSign, Briefcase } from 'lucide-react';
import { employees } from '../data/mockemployees';

const EmployeeDetails = () => {
  const { id } = useParams();
  const emp = employees.find(e => e.id === id);

  if (!emp) return <div className="text-center py-20 dark:text-white">Profile not found.</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <Link to="/employees" className="inline-flex items-center text-indigo-600 font-bold hover:gap-2 transition-all">
        <ArrowLeft size={20} className="mr-2" /> Back to Directory
      </Link>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xl">
        <div className="h-48 bg-gradient-to-r from-indigo-600 to-violet-700 relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        
        <div className="px-6 md:px-12 pb-12">
          <div className="relative -mt-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <img src={emp.image} alt={emp.name} className="w-40 h-40 rounded-[2.5rem] border-8 border-white dark:border-slate-900 shadow-2xl bg-slate-100" />
            <div className="flex-1 pb-2">
              <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight">{emp.name}</h1>
              <p className="text-xl text-indigo-600 dark:text-indigo-400 font-medium">{emp.designation} • {emp.department}</p>
            </div>
            <div className="pb-4">
              <span className="px-6 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full font-bold text-sm uppercase tracking-widest">
                {emp.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <DetailCard icon={MapPin} label="Office Location" value={emp.address} />
            <DetailCard icon={Calendar} label="Joining Date" value={emp.joiningDate} />
            <DetailCard icon={Briefcase} label="Experience" value={emp.experience} />
            <DetailCard icon={Award} label="Employee ID" value={emp.id} />
            <DetailCard icon={DollarSign} label="Annual Package" value={emp.salary} isHighlight />
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailCard = ({ icon: Icon, label, value, isHighlight }) => (
  <div className={`p-6 rounded-3xl border transition-all ${isHighlight ? 'bg-indigo-50 border-indigo-100 dark:bg-indigo-900/20 dark:border-indigo-800' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-700'}`}>
    <div className="flex items-center mb-3">
      <Icon size={18} className="text-indigo-500 mr-2" />
      <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{label}</span>
    </div>
    <p className={`text-lg font-bold ${isHighlight ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-800 dark:text-slate-100'}`}>{value}</p>
  </div>
);

export default EmployeeDetails;
