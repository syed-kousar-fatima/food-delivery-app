import { Users, UserCheck, Calendar, TrendingUp, Clock, Gift, ChevronRight } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Workforce', value: '1,248', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { label: 'Active Projects', value: '42', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
    { label: 'Leave Requests', value: '18', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30' },
    { label: 'New This Month', value: '12', icon: UserCheck, color: 'text-violet-600', bg: 'bg-violet-100 dark:bg-violet-900/30' },
  ];

  const recentActivities = [
    { id: 1, user: 'Aarav Sharma', action: 'applied for Leave', time: '2 hours ago', type: 'leave' },
    { id: 2, user: 'Ishita Kapoor', action: 'updated Profile', time: '4 hours ago', type: 'update' },
    { id: 3, user: 'New Hire', action: 'joined Engineering', time: 'Yesterday', type: 'join' },
  ];

  const upcomingEvents = [
    { id: 1, name: 'Vikram Malhotra', event: 'Birthday', date: 'Aug 07', icon: Gift, color: 'text-pink-500' },
    { id: 2, name: 'Ananya Iyer', event: 'Work Anniversary', date: 'Aug 12', icon: Clock, color: 'text-indigo-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <section>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Good Evening, Admin</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium">Here's a snapshot of your organization for August 5, 2026.</p>
      </section>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className={`${stat.bg} w-14 h-14 rounded-2xl flex items-center justify-center ${stat.color} mb-4 shadow-inner`}>
              <stat.icon size={28} />
            </div>
            <p className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

    
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Employment Growth</h3>
            <select className="bg-slate-50 dark:bg-slate-800 text-sm font-bold p-2 rounded-xl outline-none dark:text-slate-300">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="w-full h-64 relative flex items-end justify-between px-2">
            {[40, 70, 45, 90, 65, 85].map((height, i) => (
              <div key={i} className="w-12 md:w-16 bg-gradient-to-t from-indigo-600 to-violet-400 rounded-t-2xl transition-all duration-1000 hover:opacity-80 cursor-pointer group relative" style={{ height: `${height}%` }}>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                  {height + 100} Hires
                </span>
              </div>
            ))}
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-slate-100 dark:bg-slate-800"></div>
          </div>
          <div className="flex justify-between mt-4 text-xs font-bold text-slate-400 uppercase tracking-tighter">
            <span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span>
          </div>
        </div>

       
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white w-full text-left mb-6">Departments</h3>
          <div className="relative w-48 h-48">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="20" fill="transparent" className="text-slate-100 dark:text-slate-800" />
              <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="20" fill="transparent" strokeDasharray="502" strokeDashoffset="150" className="text-indigo-600" />
              <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="20" fill="transparent" strokeDasharray="502" strokeDashoffset="400" className="text-emerald-500" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-800 dark:text-white">5</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Core Units</span>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 w-full">
            <div className="flex items-center text-xs font-bold dark:text-slate-300"><div className="w-3 h-3 bg-indigo-600 rounded-full mr-2"></div> Engineering</div>
            <div className="flex items-center text-xs font-bold dark:text-slate-300"><div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div> Design</div>
          </div>
        </div>
      </div>

     
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
        <section className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Recent Activities</h3>
            <button className="text-indigo-600 font-bold text-sm hover:underline">View All</button>
          </div>
          <div className="space-y-6">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600 font-bold shadow-sm">
                    {act.user.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 transition-colors">{act.user}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{act.action}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">{act.time}</span>
              </div>
            ))}
          </div>
        </section>

      
        <section className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Upcoming Milestones</h3>
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900 transition-all">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${event.color} bg-white dark:bg-slate-900 shadow-sm`}>
                  <event.icon size={20} />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-bold text-slate-800 dark:text-white">{event.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{event.event}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-indigo-600 dark:text-indigo-400">{event.date}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl font-bold text-sm flex items-center justify-center hover:bg-indigo-100 transition-colors">
            Open Calendar <ChevronRight size={16} className="ml-1" />
          </button>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
