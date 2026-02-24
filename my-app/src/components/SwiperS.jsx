import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
export default function SwiperS() {
  return (
    <div><Swiper
      modules={[Autoplay, Pagination, Navigation]}
      spaceBetween={0}
      slidesPerView={1}
      loop={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      navigation={true}
      className="mySwiper"
    >
      {/* Slide 1 */}
      <SwiperSlide>
        <div
          className="container h-full"
          style={{
            backgroundImage: "url('https://wallpaperaccess.com/full/1496231.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100vh",
            display: "flex",
            alignItems: "center", 
          }}
        >
          <div
            className="flex-col-l-m p-t-100 p-b-30 respon5"
            style={{
              color: "white",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              padding: "40px 30px",
              borderRadius: "8px",
              textAlign: "left",
              maxWidth: "400px",
              marginLeft: "50px",
            }}
          >
            <span className="ltext-101 cl2 respon2">
              Women Collection 2018
            </span>

            <h2 className="ltext-201 cl2 p-t-19 p-b-43 respon1">
              NEW SEASON
            </h2>

            <a
              href="/product"
              className="flex-c-m stext-101 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04"
              style={{ color: "white" }}
            >
              Shop Now
            </a>
          </div>
        </div>
      </SwiperSlide>
      {/* Slide 2 */}
      <SwiperSlide>
        <div
          className="container h-full"
          style={{
            backgroundImage: "url('https://wallpaperaccess.com/full/4791517.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100vh",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            className="flex-col-l-m p-t-100 p-b-30 respon5"
            style={{
              color: "white",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              padding: "40px 30px",
              borderRadius: "8px",
              textAlign: "left",
              maxWidth: "400px",
              marginLeft: "50px",
            }}
          >
            <span className="ltext-101 cl2 respon2">
              Women Collection 2018
            </span>

            <h2 className="ltext-201 cl2 p-t-19 p-b-43 respon1">
              NEW SEASON
            </h2>

            <a
              href="/product"
              className="flex-c-m stext-101 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04"
              style={{ color: "white" }}
            >
              Shop Now
            </a>
          </div>
        </div>
      </SwiperSlide>
      {/* Slide 3 */}
      <SwiperSlide>
        <div
          className="container h-full"
          style={{
            backgroundImage: "url('https://wallpaperaccess.com/full/418795.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100vh",
            position: "relative",
            display: "flex",
            alignItems: "center", 
          }}
        >
          <div
            className="flex-col-l-m p-t-100 p-b-30 respon5"
            style={{
              color: "white",
              backgroundColor: "rgba(0, 0, 0, 0.5)", 
              padding: "40px 30px",
              borderRadius: "8px",
              textAlign: "left",
              maxWidth: "400px",
              marginLeft: "50px", 
            }}
          >
            <span className="ltext-101 cl2 respon2">
              Men Collection 2018
            </span>

            <h2 className="ltext-201 cl2 p-t-19 p-b-43 respon1">
              WINTER SALE
            </h2>

            <a
              href="/product"
              className="flex-c-m stext-101 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04"
              style={{ color: "white" }}
            >
              Shop Now
            </a>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
    </div>
  )
}
