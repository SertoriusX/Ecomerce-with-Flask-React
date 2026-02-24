import React from "react";

import ProductList from "./ProductList";
import Sesion from "./Sesion";
import SwiperS from "../components/SwiperS";

export default function Home() {
  const banners = [
    {
      img: "https://img.freepik.com/free-photo/young-girl-dressed-up-black-t-shirt-leather-trousers-holding-blank-craft-shopping-bags-with-handles-isolated-white_231208-4952.jpg?semt=ais_hybrid&w=740&q=80",
      category: "Women",
      info: "Spring 2018",
      to: '/women'
    },
    {
      img: "https://www.shutterstock.com/image-photo/young-happy-man-buying-clothes-260nw-2400843247.jpg",
      category: "Men",
      info: "Spring 2018",
      to: "/men",
    },
    {
      img: "https://thumbs.dreamstime.com/b/mother-her-boy-choosing-clothes-kids-store-little-mom-child-buying-jacket-supermarket-together-family-shopping-149480549.jpg",
      category: "Kids",
      info: "New Trend",
      to: "/kid",
    },
  ];


  return (
    <div>
      <SwiperS />
      <Sesion banners={banners} />

      <div>      <h1 className="mt-5 text-center mb-5">Product Review</h1>
      </div>


      <ProductList />
    </div>
  );
}