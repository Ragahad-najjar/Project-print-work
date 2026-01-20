import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './ProductsStyle.css'
import ImgPhone from '../../assets/img/3.png'
import ImgAirProds from  '../../assets/img/f3.png'
import AppleWatch from  "../../assets/img/AppleWatch.png"
import Laptop from '../../assets/img/Laptop.png'
import { FaStar,FaStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown ,FaRegHeart,FaShare  } from "react-icons/fa";
const Products = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
    const mockProducts = [    
        {
        id: 1,
        title: "iPhone 15 Pro",
        price: 1299,
        image: ImgPhone,
        stars: [1, 1, 1, 1, 0.5]
    },
    {
        id: 2,
        title: "AirPods Pro",
        price: 249,
        image:ImgAirProds,
        stars: [1, 1, 1,0.5]
        },
    {
        id: 3,
        title: "Apple Watch Series 9",
        price: 399,
        image: AppleWatch,
        stars: [1, 1, 0.5]
    },
    {
        id: 4,
        title: "Laptop",
        price:1100,
        image: Laptop,
        stars: [1, 1, 1, 1]
    }
    ]
    setProducts(mockProducts)
},[])

    const goToProductDetails = (productId) => {
    navigate(`/product/${productId}`);
    };

    const addToCart = (product) => {
        alert(` ${product.title}`);
    }
    return (
    <div className="containerProducts"> 
        {products.map(product => (
        <div className='Products'key={product.id}>
        <div className="ImgProducts">
            <img src={product.image}/>
        </div>
        <p className="NameProducts">
            {product.title}
        </p>
        <div className="StarsIcon">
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
        <p className='Price'><span>${product.price}</span></p>
        <div className="IconsCard">
            <span onClick={() => addToCart(product)} title="أضف إلى السلة">
                <FaCartArrowDown />
            </span>
            <span
                onClick={() => goToProductDetails(product.id)}>
                <FaShare />
            </span>
        </div>
    </div>
    ))}
</div>
    )
}
export default Products 






