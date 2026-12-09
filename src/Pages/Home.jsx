import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("default");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProducts() {
            try {
                const productResponse = await axios.get(
                    "https://fakestoreapi.com/products"
                );

                const categoryResponse = await axios.get(
                    "https://fakestoreapi.com/products/categories"
                );

                setProducts(productResponse.data);
                setCategories(categoryResponse.data);
            } catch (error) {
                setError("Failed to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    let filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    if (category !== "all") {
        filteredProducts = filteredProducts.filter(
            (product) => product.category === category
        );
    }

    if (sort === "low") {
        filteredProducts.sort(
            (a, b) => a.price - b.price
        );
    }

    if (sort === "high") {
        filteredProducts.sort(
            (a, b) => b.price - a.price
        );
    }

    if (loading) {
        return (
            <div className="message">
                <h2>Loading Products...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="message error-message">
                <h2>{error}</h2>
            </div>
        );
    }

    return (
        <div className="home">

            <section className="hero">
                <h1>Welcome to ShopEase</h1>

                <p>
                    Discover amazing products at great prices.
                </p>
            </section>

            <div className="shop-container">

                <h1 className="section-title">
                    Our Products
                </h1>

                <div className="filter-container">

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="search-input"
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">
                            All Categories
                        </option>

                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="filter-select"
                    >
                        <option value="default">
                            Sort By Price
                        </option>

                        <option value="low">
                            Low to High
                        </option>

                        <option value="high">
                            High to Low
                        </option>
                    </select>

                </div>

                {filteredProducts.length === 0 ? (
                    <div className="message">
                        <h2>No products found.</h2>
                    </div>
                ) : (
                    <div className="product-container">

                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                addToCart={addToCart}
                            />
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default Home;