import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { addProduct, getProducts } from "../services/servicesProducts";
import useProducts from "../hooks/useProducts";

const INITIAL_VALUE = {
  name: "",
  category: "",
  price: "",
  stock: "",
  // dateAdded: "",
};

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  const [form, setForm] = useState(INITIAL_VALUE);

  const { name, category, price, stock } = form;

  const navigate = useNavigate();

  const token = user?.token;

  // console.log(token);

  const { products, getAllProducts, addNewProduct, removeProduct } =
    useProducts({
      token,
    });

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const handleChange = (e) => {
    setForm((prevFormData) => ({
      ...prevFormData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (name === "" || category === "" || price === "" || stock === "") {
      return alert("Please fill all requires fields");
    }

    const newProduct = {
      name,
      category,
      price: parseFloat(price),
      stock: parseInt(stock, 10),
    };

    setForm(INITIAL_VALUE);

    addNewProduct({ newProduct, token });

    getAllProducts({ token });

    e.target.reset();
  };

  return (
    <>
      <h1>Dashboard</h1>

      <main>
        <h3>{user?.name}</h3>
        <button onClick={handleLogout}>Logout</button>

        {/* form */}
        <section className="my-3">
          <form
            onSubmit={handleSubmit}
            className="bg-slate-300 p-5 rounded-sm flex gap-1 justify-center items-center mx-auto md:w-1/2 text-black mb-5"
          >
            <input
              type="text"
              placeholder="Name"
              name="name"
              value={name}
              onChange={handleChange}
            />
            <input
              type="text"
              placeholder="Category"
              name="category"
              value={category}
              onChange={handleChange}
            />
            <input
              w-
              type="number"
              placeholder="Price"
              name="price"
              value={price}
              onChange={handleChange}
            />
            <input
              type="number"
              placeholder="Stock"
              name="stock"
              value={stock}
              onChange={handleChange}
            />
            {/* <input
              type="date"
              placeholder="Date"
              name="dateAdded"
              value={dateAdded}
              onChange={handleChange}
            /> */}

            <div>
              <button className="text-white">Add product</button>
            </div>
          </form>
          {/* product table */}

          <div className="mx-auto md:w-1/2">
            <table class="min-w-full divide-y divide-gray-200 overflow-x-auto">
              <thead class="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Category
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Price
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Stock
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Options
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                {products?.map((product) => (
                  <tr key={product.id}>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.category}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.price}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.stock}
                    </td>
                    <td>
                      <button
                        className="text-red-500 hover:text-red-700"
                        onClick={() => removeProduct({ id: product.id, token })}
                      >
                        Delete
                      </button>
                      <button className="text-blue-500 hover:text-blue-700 ml-2">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
};

export default Dashboard;
