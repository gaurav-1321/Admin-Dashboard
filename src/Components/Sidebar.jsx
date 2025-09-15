import {
  BarChart,
  ChevronDown,
  Home,
  LogOut,
  MessageSquare,
  Package,
  Settings,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

const Sidebar = ({ collapsed, currentPage, onPageChange }) => {
  const menuData = [
    { id: 1, icon: Home, label: "Dashboard", submenu: [] },
    {
      id: 2,
      icon: BarChart,
      label: "Analytics",
      submenu: [
        { id: 21, label: "Overview" },
        { id: 22, label: "Reports", extra: "New" },
        { id: 23, label: "Sales" },
      ],
    },
    {
      id: 3,
      icon: Users,
      label: "Users",
      submenu: [
        { id: 31, label: "All Users" },
        { id: 32, label: "Add User" },
        { id: 33, label: "User Roles" },
      ],
    },
    {
      id: 4,
      icon: Package,
      label: "Products",
      submenu: [
        { id: 41, label: "All Products" },
        { id: 42, label: "Add Product" },
        { id: 43, label: "Categories" },
      ],
      extra: "12",
    },
    { id: 5, icon: MessageSquare, label: "Messages", extra: "3", submenu: [] },
    {
      id: 6,
      icon: Settings,
      label: "Settings",
      submenu: [
        { id: 61, label: "Profile" },
        { id: 62, label: "Billing" },
        { id: 63, label: "Security" },
      ],
    },
    { id: 7, icon: LogOut, label: "Logout", submenu: [] },
  ];

  const [expandedItems, setExpandedItems] = useState(new Set());

  const toggleExpanded = (itemId) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <div
      className={`${
        collapsed ? "w-20" : "w-72"
      } h-full flex flex-col transition-all duration-300 bg-white dark:bg-gray-900 text-slate-800 dark:text-white border-r border-slate-200 dark:border-slate-700`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                Nexus
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Admin Panel
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuData.map((item) => {
          const isExpanded = expandedItems.has(item.id);

          return (
            <div key={item.id}>
              <button
                onClick={() => {
                  if (item.submenu.length > 0) {
                    toggleExpanded(item.id);
                  } else {
                    onPageChange(item.label);
                  }
                }}
                className={`w-full flex items-center justify-between p-3 font-semibold rounded-lg text-left transition-colors
                  ${
                    currentPage === item.label
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25"
                      : "text-slate-800 dark:text-white hover:bg-violet-200 dark:hover:bg-gray-700"
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  {!collapsed && <span className="font-medium">{item.label}</span>}
                </div>
                {!collapsed && item.submenu.length > 0 && (
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                )}
                {!collapsed && item.extra && (
                  <span className="ml-auto text-xs px-2 py-1 bg-slate-200 dark:bg-gray-600 text-slate-800 dark:text-white rounded-full">
                    {item.extra}
                  </span>
                )}
              </button>

              {/* Submenu */}
              {isExpanded && !collapsed && item.submenu.length > 0 && (
                <div className="ml-6 mt-1 space-y-1">
                  {item.submenu.map((subitem) => (
                    <button
                      key={subitem.id}
                      onClick={() => onPageChange(subitem.label)}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-gray-700"
                    >
                      {subitem.label}
                      {subitem.extra && (
                        <span className="ml-2 text-xs px-1 py-0.5 bg-slate-200 dark:bg-gray-600 text-slate-800 dark:text-white rounded-full">
                          {subitem.extra}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50 dark:bg-gray-800">
          <img
            src="/Gaurav.jpg"
            alt="Gaurav"
            className="w-10 h-10 rounded-full ring-2 ring-blue-500"
          />
          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                  Gaurav_Void
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Administrator
                </p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
