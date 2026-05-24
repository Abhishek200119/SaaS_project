import { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [editingId, setEditingId] = useState(null);
  const [tempData, setTempData] = useState({});

  const [isOpen, setIsOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });

  /* LOAD */
  useEffect(() => {
    const stored = localStorage.getItem("saas-products");
    if (stored) setProducts(JSON.parse(stored));
  }, []);

  /* SAVE */
  const saveProducts = (updated) => {
    setProducts(updated);
    localStorage.setItem("saas-products", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
  };

  /* STATUS */
  const getStockStatus = (qty) => {
    if (qty === 0) return "Out of Stock";
    if (qty < 5) return "Low Stock";
    return "In Stock";
  };

  const statusColor = (qty) => {
    if (qty === 0) return "bg-red-100 text-red-600";
    if (qty < 5) return "bg-yellow-100 text-yellow-600";
    return "bg-green-100 text-green-600";
  };

  /* ADD */
  const handleAddProduct = (e) => {
    e.preventDefault();

    const product = {
      id: Date.now(),
      name: newProduct.name,
      category: newProduct.category,
      price: Number(newProduct.price),
      quantity: Number(newProduct.quantity),
    };

    saveProducts([...products, product]);
    setNewProduct({ name: "", category: "", price: "", quantity: "" });
    setIsOpen(false);
  };

  /* DELETE */
  const handleDelete = (id) => {
    if (!window.confirm("Delete this product?")) return;
    saveProducts(products.filter((p) => p.id !== id));
  };

  /* FILTER */
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const currentProducts = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <DashboardLayout>

      <h2 className="text-2xl font-bold mb-6 text-[#33425b]">Products</h2>

      {/* TOOLBAR */}
      <div className="bg-white rounded-2xl shadow-md p-4 mb-6 flex justify-between flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg px-4 py-2 w-64"
        />

        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#33425b] text-white px-4 py-2 rounded-lg"
        >
          + Add Product
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        <table className="w-full text-left">
          <thead className="bg-[#f4f5f6] text-sm">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3">Qty</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentProducts.map((p) => (
              <tr key={p.id} className="border-t">

                <td className="px-6 py-4">{p.name}</td>

                {/* PRICE */}
                <td className="px-6 py-4">
                  {editingId === p.id ? (
                    <input
                      type="number"
                      value={tempData.price}
                      onChange={(e) =>
                        setTempData({ ...tempData, price: e.target.value })
                      }
                      className="border px-2 py-1 w-20"
                    />
                  ) : (
                    `₹ ${p.price}`
                  )}
                </td>

                {/* QTY */}
                <td className="px-6 py-4">
                  {editingId === p.id ? (
                    <input
                      type="number"
                      value={tempData.quantity}
                      onChange={(e) =>
                        setTempData({ ...tempData, quantity: e.target.value })
                      }
                      className="border px-2 py-1 w-20"
                    />
                  ) : (
                    <span className={`px-2 py-1 rounded ${statusColor(p.quantity)}`}>
                      {p.quantity}
                    </span>
                  )}
                </td>

                {/* STATUS */}
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded ${statusColor(p.quantity)}`}>
                    {getStockStatus(p.quantity)}
                  </span>
                </td>

                {/* ACTION */}
                <td className="px-6 py-4 flex gap-3">

                  {editingId === p.id ? (
                    <button
                      onClick={() => {
                        const updated = products.map((item) =>
                          item.id === p.id
                            ? {
                                ...item,
                                price: Number(tempData.price),
                                quantity: Number(tempData.quantity),
                              }
                            : item
                        );
                        saveProducts(updated);
                        setEditingId(null);
                      }}
                      className="text-green-600"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingId(p.id);
                        setTempData({
                          price: p.price,
                          quantity: p.quantity,
                        });
                      }}
                      className="text-blue-500"
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* 🔥 MODERN PAGINATION */}
        <div className="flex justify-between items-center px-6 py-4 border-t">

          {/* LEFT */}
          <div className="flex items-center gap-2">
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border px-3 py-1 rounded-lg"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>

            <span className="text-sm text-gray-600">
              Items per page
            </span>
          </div>

          {/* RIGHT */}
          <div className="flex gap-2">

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 rounded-lg ${
                  currentPage === i + 1
                    ? "bg-[#33425b] text-white"
                    : "bg-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}

          </div>

        </div>

      </div>

      {/* MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl w-96">

            <h3 className="mb-4 font-semibold">Add Product</h3>

            <form onSubmit={handleAddProduct} className="space-y-4">

              <input
                placeholder="Name"
                value={newProduct.name}
                onChange={(e)=>setNewProduct({...newProduct,name:e.target.value})}
                className="w-full border px-3 py-2 rounded"
              />

              <input
                placeholder="Category"
                value={newProduct.category}
                onChange={(e)=>setNewProduct({...newProduct,category:e.target.value})}
                className="w-full border px-3 py-2 rounded"
              />

              <input
                type="number"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e)=>setNewProduct({...newProduct,price:e.target.value})}
                className="w-full border px-3 py-2 rounded"
              />

              <input
                type="number"
                placeholder="Qty"
                value={newProduct.quantity}
                onChange={(e)=>setNewProduct({...newProduct,quantity:e.target.value})}
                className="w-full border px-3 py-2 rounded"
              />

              <button className="w-full bg-[#33425b] text-white py-2 rounded">
                Add Product
              </button>

            </form>

          </div>
        </div>
      )}

    </DashboardLayout>
  );
}

export default Products;