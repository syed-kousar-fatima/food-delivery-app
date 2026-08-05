import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, ExternalLink, Building2, Eye, ArrowUpDown } from 'lucide-react';
import { employees } from '../data/mockemployees';
import QuickViewModal from '../components/QuickViewModal';

const Employees = () => {
  const [query, setQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Optimized Filter and Sort Logic
  const processedEmployees = useMemo(() => {
    // 1. Filter the data first
    const filtered = employees.filter(emp => 
      (emp.name.toLowerCase().includes(query.toLowerCase()) || 
       emp.id.toLowerCase().includes(query.toLowerCase())) &&
      (deptFilter === 'All' || emp.department === deptFilter)
    );

    // 2. Sort the filtered result (using spread to ensure a new array instance)
    return [...filtered].sort((a, b) => {
      let comparison = 0;
      
      if (sortBy.startsWith('name')) {
        comparison = a.name.localeCompare(b.name);
      } else if (sortBy.startsWith('id')) {
        comparison = a.id.localeCompare(b.id);
      }

      // Reverse if descending
      return sortBy.endsWith('desc') ? comparison * -1 : comparison;
    });
  }, [query, deptFilter, sortBy]);

  const openQuickView = (emp) => {
    setSelectedEmp(emp);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header & Controls Section */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Employee Directory</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            Showing {processedEmployees.length} team members
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full xl:w-auto">
          {/* Search */}
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search name or ID..." 
              className="pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full outline-none focus:ring-2 ring-indigo-500 text-slate-900 dark:text-white placeholder-slate-400 shadow-sm transition-all"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Department Filter */}
          <div className="relative">
            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
            <select 
              className="pl-11 pr-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full outline-none focus:ring-2 ring-indigo-500 text-slate-900 dark:text-white shadow-sm appearance-none cursor-pointer transition-all"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              <option value="All">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="HR">HR</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          {/* Sort Options */}
          <div className="relative">
            <ArrowUpDown className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
            <select 
              className="pl-11 pr-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full outline-none focus:ring-2 ring-indigo-500 text-slate-900 dark:text-white shadow-sm appearance-none cursor-pointer transition-all"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="id-asc">ID: Low to High</option>
              <option value="id-desc">ID: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
        {processedEmployees.map((emp) => (
          <div key={emp.id} className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-6 hover:shadow-2xl transition-all duration-500 group">
            <div className="flex justify-between items-start">
              <div className="relative">
                <img src={emp.image} alt={emp.name} className="w-20 h-20 rounded-2xl object-cover bg-slate-100 dark:bg-slate-800" />
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-white dark:border-slate-900 ${emp.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
              </div>
              <button 
                onClick={() => openQuickView(emp)}
                className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl transition-colors"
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

      {processedEmployees.length === 0 && (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 font-medium">No team members found matching your search.</p>
        </div>
      )}

      <QuickViewModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        employee={selectedEmp} 
      />
    </div>
  );
};

export default Employees;
