import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, Phone, ExternalLink, Building2, Eye } from 'lucide-react';
import { employees } from '../data/mockemployees';
import QuickViewModal from '../components/QuickViewModal'; 

const Employees = () => {
  const [query, setQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  

  const [selectedEmp, setSelectedEmp] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = employees.filter(emp => 
    (emp.name.toLowerCase().includes(query.toLowerCase()) || emp.id.toLowerCase().includes(query.toLowerCase())) &&
    (deptFilter === 'All' || emp.department === deptFilter)
  );


  const openQuickView = (emp) => {
    setSelectedEmp(emp);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Employee Directory</h1>
          <p className="text-slate-500 dark:text-slate-400">Managing {employees.length} team members.</p>
        </div>
        
       
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
        {filtered.map((emp) => (
          <div key={emp.id} className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-6 hover:shadow-2xl transition-all duration-500 group">
            <div className="flex justify-between items-start">
              <div className="relative">
                <img src={emp.image} alt={emp.name} className="w-20 h-20 rounded-2xl object-cover bg-slate-100" />
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-white dark:border-slate-900 ${emp.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
              </div>
             
              <button 
                onClick={() => openQuickView(emp)}
                className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl transition-colors"
                title="Quick View"
              >
                <Eye size={20} />
              </button>
            </div>

            <div className="mt-5">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">{emp.name}</h3>
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm">{emp.designation}</p>
              
              <div className="mt-4 space-y-3">
                <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
                  <Building2 size={16} className="mr-3 opacity-70" /> {emp.department}
                </div>
                <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
                  <Mail size={16} className="mr-3 opacity-70" /> {emp.email}
                </div>
              </div>
            </div>

            <Link 
              to={`/employees/${emp.id}`} 
              className="mt-6 flex items-center justify-center w-full py-3 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all"
            >
              Full Profile <ExternalLink size={16} className="ml-2" />
            </Link>
          </div>
        ))}
      </div>

      
      <QuickViewModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        employee={selectedEmp} 
      />
    </div>
  );
};

export default Employees;
