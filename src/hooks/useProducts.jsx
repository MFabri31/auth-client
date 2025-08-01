import { useState } from "react";
import {
  getProducts,
  deleteProduct,
  addProduct,
} from "../services/servicesProducts";
import { useEffect } from "react";

const useProducts = ({ token }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const getAllProducts = async ({ token }) => {
    try {
      setLoading(true);
      const data = await getProducts({ token });

      // if (!response.ok) throw { title: data.title };
      setProducts(data.data);

      setError(false);
    } catch (error) {
      setError(error);
      setProducts(null);
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllProducts({ token });
  }, []);

  const addNewProduct = async ({ newProduct, token }) => {
    const res = await addProduct({ newProduct, token });
    console.log(res);
  };

  const removeProduct = async ({ id, token }) => {
    const res = await deleteProduct({ id, token });

    console.log(res);
    setProducts(products.filter((product) => product.id !== id));
  };

  return {
    products,
    loading,
    error,
    getAllProducts,
    addNewProduct,
    removeProduct,
  };
};

export default useProducts;
