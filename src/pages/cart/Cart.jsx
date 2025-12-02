import React, { useEffect, useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import myContext from "../../context/data/myContext";
import { useContext } from "react";
import Modal from "../../components/modal/Modal";
import { useSelector, useDispatch } from "react-redux";
import { deleteToCart } from "../../redux/cartSlice";
import { JazzCashPaymentGateway } from '../../components/jazzcash/JazzCashPaymentGateway';

function Cart() {
  const { theme } = useContext(myContext);
  const [display, setDisplay] = useState(false);
  const dispatch = useDispatch();
  const cartProducts = useSelector((state) => state.cart.items);
  const [subtotal, setSubtotal] = useState(0);
  const [shippingCost, setShippingCost] = useState(0);

  const currentUser = JSON.parse(localStorage.getItem("user")) || [];
  const currentUserCartData = cartProducts.find(
    (item) => item.user === currentUser.email
  );

  useEffect(() => {
    let total = 0;
    let shipping = 0;
    currentUserCartData?.productList?.forEach((product) => {
      total += Number(product.price);
      shipping += 5;
    });
    setSubtotal(total);
    setShippingCost(shipping);
    localStorage.setItem("cartItems", JSON.stringify(cartProducts));
  }, [cartProducts]);

  return (
    <div className="w-full flex justify-center py-8 ">
      <div
        className={`w-[1460px] relative mx-4 p-6 rounded-lg shadow-lg ${
          display
            ? theme === "rgb(223 223 223)"
              ? "bg-gray-200"
              : "bg-[oklch(0.26_0_0)]"
            : theme === "rgb(223 223 223)"
            ? "bg-gray-100"
            : "bg-[oklch(0.31_0_0)]"
        }`}
      >
        <h1 className="text-2xl font-bold text-center mb-6">Cart Items</h1>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Cart Items */}
          <div className="flex-1 flex flex-col gap-4">
            {currentUserCartData?.productList?.length === 0 && (
              <p className="text-center text-gray-500">Your cart is empty</p>
            )}
            {currentUserCartData?.productList?.map((product, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row gap-4 p-4 rounded-lg shadow-sm transition hover:shadow-md ${
                  theme === "rgb(223 223 223)"
                    ? "bg-white"
                    : "bg-[oklch(0.28_0_0)]"
                }`}
              >
                <div className="w-full md:w-32 h-32 flex-shrink-0">
                  <img
                    src={product.url}
                    alt={product.tittle}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="font-semibold text-lg">{product.tittle}</h2>
                    <RiDeleteBin6Line
                      className="text-red-500 cursor-pointer hover:text-red-700 transition"
                      onClick={() =>
                        dispatch(
                          deleteToCart({
                            user: currentUser.email,
                            productID: product.id,
                          })
                        )
                      }
                    />
                  </div>
                  <p className="text-gray-600 mb-1">{product.description}</p>
                  <p className="font-bold text-lg">${product.price}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Box */}
          <div
            className={`w-full h-[300px] md:w-72 p-6 rounded-lg flex flex-col gap-4 shadow-md ${
              theme === "rgb(223 223 223)"
                ? "bg-white"
                : "bg-[oklch(0.28_0_0)]"
            }`}
          >
            <div className="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Shipping</span>
              <span>${shippingCost}</span>
            </div>
            <hr />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${subtotal + shippingCost}</span>
            </div>
            <button
              className="w-full py-2 bg-orange-500 rounded-lg font-bold text-white hover:bg-orange-600 transition"
              onClick={() => setDisplay(!display)}
            >
              Buy Now
            </button>
            {/* <JazzCashPaymentGateway amount={subtotal + shippingCost} /> */}
          </div>
        </div>

        {/* Modal */}
        {display && (
          <div
            className="absolute inset-0 z-10 bg-black/40 flex justify-center items-center"
            onClick={() => setDisplay(false)}
          >
            <Modal display={display} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
