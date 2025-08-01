import React  from "react";
import Product from "../components/Product";
import { useEffect,useState } from "react";
import Spinner from "../components/Spinner";
import "./Home.css";

const Home = () => {
  const API_URL = "https://fakestoreapi.com/products";

  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);

  async function fetchProductData() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error(error);
      setPosts([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProductData();
  }, []);

return (
  <div className="home-container">
    {loading ? (
      <div className="spinner-wrapper">
        <Spinner />
      </div>
    ) : posts.length > 0 ? (
      <div className="products-grid">
        {posts.map((post) => (
          <Product key={post.id} post={post} />
        ))}
      </div>
    ) : (
      <div className="empty-state">No products found</div>
    )}
  </div>
);

};

export default Home;
