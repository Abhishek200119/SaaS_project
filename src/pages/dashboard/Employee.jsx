import { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Modal from "../../components/ui/Modal";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  /* LOAD DATA */
  useEffect(() => {
    const stored = localStorage.getItem("saas-employees");
    if (stored) {
      setEmployees(JSON.parse(stored));
    } else {
      const demo = [
        {
          id: 1,
          name: "Amit Verma",
          email: "amit@company.com",
          role: "Manager",
          joined: "10/03/2026",
        },
      ];
      setEmployees(demo);
      localStorage.setItem("saas-employees", JSON.stringify(demo));
    }
  }, []);

  /* ADD EMPLOYEE (FIXED) */
  const handleAddEmployee = (e) => {
    e.preventDefault();

    const employee = {
      id: Date.now(),
      name: newEmployee.name,
      email: newEmployee.email,
      role: newEmployee.role,
      joined: new Date().toLocaleDateString(),
    };

    const updated = [...employees, employee];

    setEmployees(updated);
    localStorage.setItem("saas-employees", JSON.stringify(updated));

    setIsOpen(false);
    setNewEmployee({ name: "", email: "", role: "" });
  };

  /* DELETE (FIXED) */
  const handleDelete = (id) => {
    const updated = employees.filter((e) => e.id !== id);

    setEmployees(updated);
    localStorage.setItem("saas-employees", JSON.stringify(updated));
  };

  const filtered = employees.filter((e) =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const currentEmployees = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <DashboardLayout>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">

        <h2 className="text-2xl font-bold text-[#33425b]">
          Employees
        </h2>

        <div className="flex items-center gap-3 flex-wrap">

          <input
            type="text"
            placeholder="Search employee..."
            className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}
          />

          <button
            onClick={()=>setIsOpen(true)}
            className="bg-[#33425b] hover:bg-[#38817a] text-white px-4 py-2 rounded-lg transition"
          >
            + Add Employee
          </button>

        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-[#f4f5f6] text-[#33425b] text-sm">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Joined</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="text-sm">

            {currentEmployees.map((emp)=>(
              <tr
                key={emp.id}
                className="border-t hover:bg-[#f9fafb] transition"
              >
                <td className="px-6 py-4 text-gray-500">
                  #{emp.id}
                </td>

                <td className="px-6 py-4 font-medium text-[#33425b]">
                  {emp.name}
                </td>

                <td className="px-6 py-4">{emp.email}</td>

                <td className="px-6 py-4">{emp.role}</td>

                <td className="px-6 py-4 text-gray-500">
                  {emp.joined}
                </td>

                <td className="px-6 py-4">
                  <button
                    onClick={()=>handleDelete(emp.id)}
                    className="text-red-500 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-between items-center px-6 py-4 border-t flex-wrap gap-4">

          <div className="flex items-center gap-2">
            <select
              value={itemsPerPage}
              onChange={(e)=>setItemsPerPage(Number(e.target.value))}
              className="border px-2 py-1 rounded focus:ring-1 focus:ring-[#38817a]"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>

            <span className="text-sm text-gray-600">
              Items per page
            </span>
          </div>

          <div className="flex gap-2 flex-wrap">

            {[...Array(totalPages)].map((_,index)=>(
              <button
                key={index}
                onClick={()=>setCurrentPage(index+1)}
                className={`px-3 py-1 rounded-lg text-sm transition ${
                  currentPage===index+1
                    ? "bg-[#33425b] text-white"
                    : "bg-gray-200 hover:bg-[#87dfd6]/40"
                }`}
              >
                {index+1}
              </button>
            ))}

          </div>

        </div>

      </div>

      {/* MODAL */}
      <Modal isOpen={isOpen} onClose={()=>setIsOpen(false)}>

        <form onSubmit={handleAddEmployee} className="space-y-4">

          <h3 className="text-lg font-semibold text-[#33425b]">
            Add Employee
          </h3>

          <input
            type="text"
            placeholder="Name"
            value={newEmployee.name}
            onChange={(e)=>
              setNewEmployee({...newEmployee,name:e.target.value})
            }
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={newEmployee.email}
            onChange={(e)=>
              setNewEmployee({...newEmployee,email:e.target.value})
            }
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
            required
          />

          <input
            type="text"
            placeholder="Role"
            value={newEmployee.role}
            onChange={(e)=>
              setNewEmployee({...newEmployee,role:e.target.value})
            }
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-[#33425b] hover:bg-[#38817a] text-white py-2 rounded-lg transition"
          >
            Add Employee
          </button>

        </form>

      </Modal>

    </DashboardLayout>
  );
}

export default Employees;