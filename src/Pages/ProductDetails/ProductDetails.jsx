import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetailsStyle.css'
// استيراد الصور
import ImgPhone from '../../assets/img/3.png';
import ImgAirProds from '../../assets/img/f3.png';
import AppleWatch from '../../assets/img/AppleWatch.png';
import Laptop from '../../assets/img/Laptop.png';
import { FaStar, FaStarHalfStroke } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa";

const ProductDetails = () => {
    const { productId } = useParams();
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState(1);

    // بيانات وهمية للمنتجات (نفسها في Products)
    const mockProducts = [
        {
            id: 1,
            title: "iPhone 15 Pro",
            price: 1299,
            image: ImgPhone,
            stars: [1, 1, 1, 1, 0.5],
            description: "The iPhone 15 Pro delivers power and elegance. Its durable titanium design, advanced triple-camera system, and immersive Super Retina XDR display are all powered by the revolutionary A17 Pro chip for an exceptional experience."
        },
        {
            id: 2,
            title: "AirPods Pro",
            price: 249,
            image: ImgAirProds,
            stars: [1, 1, 1, 0.5],
            description: "Experience immersive sound with AirPods Pro. Their adaptive Active Noise Cancellation, personalized spatial audio, and comfortable in-ear design deliver exceptional audio and crystal-clear call quality."
        },
        {
            id: 3,
            title: "Apple Watch Series 9",
            price: 399,
            image: AppleWatch,
            stars: [1, 1, 0.5],
            description: "The Apple Watch Series 9 is your ultimate health and fitness companion. Featuring a brilliant Always-On Retina display, powerful new S9 chip for faster performance, and groundbreaking Double Tap gesture for effortless control."
        },
        {
            id: 4,
            title: "Laptop",
            price: 1100,
            image: Laptop,
            stars: [1, 1, 1, 1],
            description:"Experience ultimate power and portability with the Apple MacBook. Its stunning Retina display, lightning-fast M-series chip, and all-day battery life are seamlessly integrated into a sleek, premium aluminum design for exceptional productivity and creativity."
        }
    ];
    const product = mockProducts.find(p => p.id === parseInt(productId));
    if (!product) {
        return <div className="product-not-found">المنتج غير موجود</div>;
    }
    const increaseQuantity = () => {
        setQuantity(prev => prev + 1);
    };
    const decreaseQuantity = () => {
        setQuantity(prev => (prev > 1 ? prev - 1 : 1));
    };
    const addToCart = () => {
        alert(`تمت إضافة ${product.title} (الكمية: ${quantity}) إلى السلة`);
      };
    const goToHome = () => {
        navigate('/');
    };

    return (
        <div className="product-details-container">
            <div className="product-image">
                <img src={product.image} alt={product.title} />
            </div>
            <div className="product-details-content">
                <div className="product-info">
                    <h1 className="product-title">{product.title}</h1>
                    <div className="product-description">
                        <h3>Description</h3>
                        <p>{product.description}</p>
                        <p className="product-price"><span>${product.price}</span></p>
                    </div>
                    <div className="quantity-selector">
                        <h3> Quantity:</h3>
                        <div className="quantity-controls">
                            <button onClick={decreaseQuantity} className="quantity-btn">-</button>
                            <span className="quantity-value">{quantity}</span>
                            <button onClick={increaseQuantity} className="quantity-btn">+</button>
                        </div>
                    </div>
                    <div className="product-stars">
                        {product.stars.map((star, index) => {
                            if (star === 1) {
                                return <FaStar key={index} />;
                            } else if (star === 0.5) {
                                return <FaStarHalfStroke key={index} />;
                            } else {
                                return <FaStar key={index} />;
                            }
                        })}
                    </div>
                    <div className='Button'>
                    <button onClick={addToCart} className="Buttons">
                        Add to Cart
                    </button>
                        <button onClick={goToHome} className="Buttons ">
                        Back to Home
            </button></div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;