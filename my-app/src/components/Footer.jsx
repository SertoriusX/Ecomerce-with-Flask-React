import React from "react";

export default function Footer() {
  return (
    <footer className="bg3 p-t-75 p-b-32">
      <div className="container">
        <div className="row">
          {/* Categories */}
          <div className="col-sm-6 col-lg-3 p-b-50">
            <h4 className="stext-301 cl0 p-b-30">Categories</h4>
            <ul>
              <li className="p-b-10">
                <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                  Women
                </a>
              </li>
              <li className="p-b-10">
                <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                  Men
                </a>
              </li>
              <li className="p-b-10">
                <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                  Shoes
                </a>
              </li>
              <li className="p-b-10">
                <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                  Watches
                </a>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div className="col-sm-6 col-lg-3 p-b-50">
            <h4 className="stext-301 cl0 p-b-30">Help</h4>
            <ul>
              <li className="p-b-10">
                <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                  Track Order
                </a>
              </li>
              <li className="p-b-10">
                <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                  Returns
                </a>
              </li>
              <li className="p-b-10">
                <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                  Shipping
                </a>
              </li>
              <li className="p-b-10">
                <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Get in touch */}
          <div className="col-sm-6 col-lg-3 p-b-50">
            <h4 className="stext-301 cl0 p-b-30">GET IN TOUCH</h4>
            <p className="stext-107 cl7 size-201">
              Any questions? Let us know in store at 8th floor, 379 Hudson St,
              New York, NY 10018 or call us on (+1) 96 716 6879
            </p>
            <div className="p-t-27">
              <a href="#" className="fs-18 cl7 hov-cl1 trans-04 m-r-16">
                <i className="fa fa-facebook"></i>
              </a>
              <a href="#" className="fs-18 cl7 hov-cl1 trans-04 m-r-16">
                <i className="fa fa-instagram"></i>
              </a>
              <a href="#" className="fs-18 cl7 hov-cl1 trans-04 m-r-16">
                <i className="fa fa-pinterest-p"></i>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-sm-6 col-lg-3 p-b-50">
            <h4 className="stext-301 cl0 p-b-30">Newsletter</h4>
            <form>
              <div className="wrap-input1 w-full p-b-4">
                <input
                  className="input1 bg-none plh1 stext-107 cl7"
                  type="email"
                  name="email"
                  placeholder="email@example.com"
                />
                <div className="focus-input1 trans-04"></div>
              </div>

              <div className="p-t-18">
                <button
                  type="submit"
                  className="flex-c-m stext-101 cl0 size-103 bg1 bor1 hov-btn2 p-lr-15 trans-04"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="p-t-40">
     

          <p className="stext-107 cl6 txt-center">
            Copyright © {new Date().getFullYear()} All rights reserved | Made with{" "}
            <i className="fa fa-heart-o" aria-hidden="true"></i> by{" "}
            <a href="https://colorlib.com" target="_blank" rel="noreferrer">
              Colorlib
            </a>{" "}
            &amp; distributed by{" "}
            <a href="https://themewagon.com" target="_blank" rel="noreferrer">
              ThemeWagon
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}