import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  UserCog,
  FileText,
  BarChart2,
  Settings,
  HelpCircle,
  LogOut
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {

  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "Order", path: "/orders", icon: <ShoppingCart size={18} /> },
    { name: "Product", path: "/products", icon: <Package size={18} /> },
    { name: "Customer", path: "/customers", icon: <Users size={18} /> },
    { name: "Employee", path: "/employees", icon: <UserCog size={18} /> },
    { name: "Billing", path: "/billing", icon: <FileText size={18} /> },
    { name: "Analytics", path: "/analytics", icon: <BarChart2 size={18} /> },
    { name: "Setting", path: "/settings", icon: <Settings size={18} /> },
    { name: "Help", path: "/help", icon: <HelpCircle size={18} /> }
  ];

  return (
    <div className="w-64 h-screen bg-primary text-text p-4 fixed flex flex-col justify-between">
      
      {/* Top */}
      <div>
        <h2 className="text-xl font-bold mb-8 px-2 text-text">
          Product SaaS-- Nova
        </h2>

        <nav className="flex flex-col space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg transition-all
                ${
                  isActive
                    ? "bg-accent text-text"
                    : "hover:bg-secondary hover:text-background text-text/80"
                }`
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Logout */}
      <div>
        <div
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all
          hover:bg-accent/20 text-red-400"
        >
          <LogOut size={18} />
          <span>Log out</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;