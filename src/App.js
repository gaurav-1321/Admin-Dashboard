import { useState } from "react";
import Dash from "./Components/Dashboard/Dash";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";

const App = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex h-screen overflow-hidden bg-white dark:bg-black transition-colors duration-500">
        {/* Sidebar */}
        <aside
          className={`bg-white dark:bg-gray-900 text-slate-800 dark:text-white shadow-lg z-30 transition-all duration-300
          ${isSidebarCollapsed ? "w-20" : "w-64"} hidden lg:flex flex-col`}
        >
          <Sidebar
            collapsed={isSidebarCollapsed}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </aside>

        {/* Main Area */}
        <div className="flex-1 flex flex-col bg-white dark:bg-black transition-colors duration-500">
          <Header
            onMenuClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            onToggleTheme={() => setDarkMode(!darkMode)}
          />

          <main className="flex-1 p-6 overflow-y-auto">
            {currentPage === "dashboard" && <Dash />}
            {currentPage === "analytics-overview" && <div>📊 Analytics Overview</div>}
            {currentPage === "analytics-reports" && <div>📑 Analytics Reports</div>}
            {currentPage === "analytics-sales" && <div>💰 Sales Data</div>}

            {currentPage === "users-all" && <div>👥 All Users</div>}
            {currentPage === "users-add" && <div>➕ Add User</div>}
            {currentPage === "users-roles" && <div>🔑 User Roles</div>}

            {currentPage === "products-all" && <div>📦 All Products</div>}
            {currentPage === "products-add" && <div>🆕 Add Product</div>}
            {currentPage === "products-categories" && <div>🏷️ Categories</div>}

            {currentPage === "messages" && <div>💬 Messages</div>}

            {currentPage === "settings-profile" && <div>⚙️ Profile Settings</div>}
            {currentPage === "settings-billing" && <div>💳 Billing</div>}
            {currentPage === "settings-security" && <div>🔒 Security</div>}

            {currentPage === "logout" && <div>🚪 Logging out...</div>}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
