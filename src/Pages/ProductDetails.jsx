import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ProductDetails({ addToCart }) {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProduct() {
            try {
                const response = await axios.get(
                    `https://fakestoreapi.com/products/${id}`
                );

                setProduct(response.data);
            } catch (error) {
                setError("Failed to load product details.");
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="message">
                <h2>Loading Product Details...</h2>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="message">
                <h2>{error || "Product not found."}</h2>

                <Link to="/" className="details-button">
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="details-page">

            <div className="details-card">

                <div className="details-image-container">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="details-image"
                    />
                </div>

                <div className="details-info">

                    <p className="product-category">
                        {product.category}
                    </p>

                    <h1>{product.title}</h1>

                    <p className="product-rating">
                        ⭐ {product.rating.rate}
                        <span>
                            ({product.rating.count} reviews)
                        </span>
                    </p>

                    <h2 className="product-price">
                        ${product.price.toFixed(2)}
                    </h2>

                    <p className="details-description">
                        {product.description}
                    </p>

                    <button
                        className="add-button details-add-button"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </button>

                    <Link to="/" className="back-link">
                        Continue Shopping
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;