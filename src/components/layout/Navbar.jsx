import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user } = useAuth();

  return (
    <div className="h-16 bg-primary  shadow-sm flex justify-between items-center px-8 ml-64">
      <h1 className="font-semibold text-text">
        Welcome, {user?.email}
      </h1>
    </div>
  );
}

export default Navbar;