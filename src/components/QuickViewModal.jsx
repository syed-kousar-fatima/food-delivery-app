import { X, Mail, Phone, Building2 } from 'lucide-react';

const QuickViewModal = ({ isOpen, onClose, employee }) => {
  if (!isOpen || !employee) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
    
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

  
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-sm rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-300">
        
    
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full hover:rotate-90 transition-all z-10"
        >
          <X size={18} />
        </button>

     
        <div className="p-8">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <img 
                src={employee.image} 
                alt={employee.name} 
                className="w-24 h-24 rounded-3xl object-cover border-4 border-indigo-50 dark:border-indigo-900/30 shadow-lg"
              />
              <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-white dark:border-slate-900 ${employee.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
            </div>

            <div className="mt-4">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">{employee.name}</h3>
              <p className="text-indigo-600 dark:text-indigo-400 font-bold text-sm">{employee.designation}</p>
            </div>

            <div className="w-full mt-8 space-y-4">
              <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
                <Building2 size={18} className="text-indigo-500 mr-3" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{employee.department}</span>
              </div>
              <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
                <Mail size={18} className="text-indigo-500 mr-3" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">{employee.email}</span>
              </div>
              <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
                <Phone size={18} className="text-indigo-500 mr-3" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{employee.phone}</span>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="w-full mt-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 dark:shadow-none transition-all"
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
