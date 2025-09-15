import { ArrowRight, DollarSign, MessageSquare, ShoppingCart, Users } from "lucide-react";

const Statsgrid = () => {
  const stats = [
   { 
    title: "Users", 
    value: "1,245", 
    change: "+12%", 
    trend: "up", 
    icon: Users, 
    color: "green", 
    bgColor: "bg-green-100", 
    textColor: "text-green-600" 
  },
  { 
    title: "Revenue", 
    value: "$34,200", 
    change: "-5%", 
    trend: "down", 
    icon: DollarSign, 
    color: "red", 
    bgColor: "bg-red-100", 
    textColor: "text-red-600" 
  },
  { 
    title: "Orders", 
    value: "980", 
    change: "+8%", 
    trend: "up", 
    icon: ShoppingCart, 
    color: "blue", 
    bgColor: "bg-blue-100", 
    textColor: "text-blue-600" 
  },
  { 
    title: "Feedback", 
    value: "320", 
    change: "+3%", 
    trend: "up", 
    icon: MessageSquare, 
    color: "yellow", 
    bgColor: "bg-yellow-100", 
    textColor: "text-yellow-600" 
  },
  
];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div 
          key={idx}
          className="bg-white/80 dark:bg-slate-700/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 transition-all duration-300"
        >
          <div className="flex items-start justify-between">
            {/* Left side */}
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                {stat.title}
              </p>
              <p className="text-3xl font-bold text-black dark:text-white mb-2">
                {stat.value}
              </p>
              <div className="flex items-center space-x-2">
                <ArrowRight className={`w-4 h-4 ${stat.textColor}`} />
                <span className={stat.textColor}>{stat.change}</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">vs Last</span>
              </div>
            </div>

            {/* Icon box */}
            <div className={`p-3 rounded-full ${stat.bgColor}`}>
              <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Statsgrid;
