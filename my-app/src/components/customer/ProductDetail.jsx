import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import BaseUrl from '../../api/BaseUrl'
import UserContext from '../../context/UserContext'

export default function ProductDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { token } = useContext(UserContext)
    const [data, setData] = useState(null)

    useEffect(() => {
        axios
            .get(`${BaseUrl}/product/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then(res => setData(res.data))
            .catch(err => console.log(err))
    }, [id, token])

    if (!data) return <div className="container mt-5">Loading...</div>

    const product = data.product

    return (
        <>
            {/* Header can be extracted to a separate component */}
            <header className="header-v4">
                <div className="container-menu-desktop">
                    <div className="top-bar">
                        <div className="content-topbar flex-sb-m h-full container">
                            <div className="left-top-bar">
                                Free shipping for standard order over $100
                            </div>
                            <div className="right-top-bar flex-w h-full">
                                <a href="#" className="flex-c-m trans-04 p-lr-25">Help & FAQs</a>
                                <a href="#" className="flex-c-m trans-04 p-lr-25">My Account</a>
                                <a href="#" className="flex-c-m trans-04 p-lr-25">EN</a>
                                <a href="#" className="flex-c-m trans-04 p-lr-25">USD</a>
                            </div>
                        </div>
                    </div>
                  
                </div>
            </header>

            {/* Breadcrumb */}
            <div className="container mt-4">
                <div className="bread-crumb flex-w p-l-25 p-r-15 p-t-30 p-lr-0-lg">
                    <a href="/" className="stext-109 cl8 hov-cl1 trans-04">
                        Home <i className="fa fa-angle-right m-l-9 m-r-10"></i>
                    </a>
                    <a href="/products" className="stext-109 cl8 hov-cl1 trans-04">
                        {product.gender_name} <i className="fa fa-angle-right m-l-9 m-r-10"></i>
                    </a>
                    <span className="stext-109 cl4">{product.name}</span>
                </div>
            </div>

            {/* Product Detail */}
            <section className="sec-product-detail bg0 p-t-65 p-b-60">
                <div className="container">
                    <div className="row">
                        {/* Product Images */}
                        <div className="col-md-6 col-lg-7 p-b-30">
                            <div className="p-l-25 p-r-30 p-lr-0-lg">
                                <div className="wrap-slick3 flex-sb flex-w">
                                    <div className="slick3 gallery-lb">
                                        <div className="item-slick3" data-thumb={`${BaseUrl}/uploads/${product.img}`}>
                                            <div className="wrap-pic-w pos-relative">
                                                <img src={`${BaseUrl}/uploads/${product.img}`} alt={product.name} />
                                                <a className="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04"
                                                   href={`${BaseUrl}/uploads/${product.img}`}>
                                                    <i className="fa fa-expand"></i>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-5 p-b-30">
                            <div className="p-r-50 p-t-5 p-lr-0-lg">
                                <h4 className="mtext-105 cl2 js-name-detail p-b-14">{product.name}</h4>
                                <span className="mtext-106 cl2">${product.price}</span>
                                <p className="stext-102 cl3 p-t-23">{product.description || "No description available."}</p>

                                {/* Options */}
                                <div className="p-t-33">
                                    <div className="flex-w flex-r-m p-b-10">
                                        <div className="size-203 flex-c-m respon6">Size</div>
                                        <div className="size-204 respon6-next">
                                            <select className="js-select2">
                                                <option>Choose an option</option>
                                                <option>Size S</option>
                                                <option>Size M</option>
                                                <option>Size L</option>
                                                <option>Size XL</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex-w flex-r-m p-b-10">
                                        <div className="size-203 flex-c-m respon6">Color</div>
                                        <div className="size-204 respon6-next">
                                            <select className="js-select2">
                                                <option>Choose an option</option>
                                                <option>Red</option>
                                                <option>Blue</option>
                                                <option>White</option>
                                                <option>Grey</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex-w flex-r-m p-b-10">
                                        <input type="number" className="mtext-104 cl3 txt-center num-product" defaultValue={1} />
                                        <button className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04"
                                                onClick={() => alert('Add to cart clicked!')}>
                                            Add to cart
                                        </button>
                                    </div>
                                </div>

                                <button className="btn btn-secondary mt-4" onClick={() => navigate(-1)}>Back</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}