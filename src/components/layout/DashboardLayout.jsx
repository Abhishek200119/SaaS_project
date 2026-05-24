import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function DashboardLayout({ children }) {
  return (
    <div className="bg-primary">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 min-h-screen bg-text">
        
        {/* Navbar FIXED & ALIGNED */}
        <div className="fixed top-0 left-0 right-0 z-50">
          <Navbar />
        </div>

        {/* Content BELOW navbar */}
        <div className="pt-20 p-8">
          {children}
        </div>

      </div>
    </div>
  );
}
export default DashboardLayout;