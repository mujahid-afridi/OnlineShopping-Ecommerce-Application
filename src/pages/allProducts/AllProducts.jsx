// import React, { useContext, useEffect } from "react";
// import myContext from "../../context/data/myContext";
// import { useSelector, useDispatch } from "react-redux";
// import { addToCart } from "../../redux/cartSlice";

// function AllProducts() {
//   const { getProductsFromDB, allProducts, loading, theme } = useContext(myContext);
//   const dispatch = useDispatch();
//   const selector = useSelector((state) => state.cart.items);
//   const user = JSON.parse(localStorage.getItem("user"));

//   useEffect(() => {
//     getProductsFromDB(); // fetch products on mount
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("cartItems", JSON.stringify(selector));
//   }, [selector]);

//   if (loading) {
//     return <div>Loading products...</div>;
//   }

//   return (
//     <div className="w-full flex justify-center my-[2rem]">
//       <div className="w-[1460px] mx-[2rem]">
//         <h1 className="text-3xl font-bold text-center my-[1rem]">All Products</h1>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[12px]">
//           {allProducts.length === 0 ? (
//             <p>No products found</p>
//           ) : (
//             allProducts.map((product, index) => (
//               <div
//                 key={index}
//                 className={`w-[90%] h-full p-[10px] border-1 rounded-xl border-gray-800 ${
//                   theme === "rgb(223 223 223)"
//                     ? "bg-gray-400"
//                     : "bg-[oklch(0.31_0_0)]"
//                 } m-auto`}
//               >
//                 <div>
//                   <img
//                     src={product.url}
//                     alt={product.tittle}
//                     className="w-[100%] object-cover rounded"
//                   />
//                 </div>
//                 <div className="py-[1rem]">
//                   <p>{product.category}</p>
//                   <h1 className="text-xl font-bold">{product.tittle}</h1>
//                   <p className="my-[10px]">${product.price}</p>
//                   <button
//                     className="w-full bg-pink-500 rounded-xl p-[10px] cursor-pointer"
//                     onClick={() => {
//                       console.log("addToCart btn clicked");
//                       dispatch(addToCart({ user: user.email, product }));
//                     }}
//                   >
//                     Add to cart
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AllProducts;




import React, { useContext, useEffect } from "react";
import myContext from "../../context/data/myContext";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";

function AllProducts() {
  const { getProductsFromDB, allProducts, loading, theme } = useContext(myContext);
  const dispatch = useDispatch();
  const selector = useSelector((state) => state.cart.items);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    getProductsFromDB(); // fetch products on mount
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(selector));
  }, [selector]);

  if (loading) {
    return <div>Loading products...</div>;
  }

  return (
    <div className="w-full flex justify-center my-8">
      <div className="w-[1460px] mx-8">
        <h1 className="text-3xl font-bold text-center my-6">All Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {allProducts.length === 0 ? (
            <p className="text-center col-span-full">No products found</p>
          ) : (
            allProducts.map((product, index) => (
              <div
                key={index}
                className={`w-[95%] h-full p-4 border rounded-2xl shadow-lg transition-transform hover:scale-105 ${
                  theme === "rgb(223 223 223)"
                    ? "bg-gray-400 border-gray-300"
                    : "bg-[oklch(0.31_0_0)] border-gray-700"
                } m-auto`}
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={product.url}
                    alt={product.tittle}
                    className="w-full h-48 object-cover transition-transform hover:scale-110"
                  />
                </div>
                <div className="py-4 flex flex-col gap-2">
                  <p className="text-sm text-gray-500">{product.category}</p>
                  <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">{product.tittle}</h1>
                  <p className="my-2 text-md font-semibold text-pink-600">${product.price}</p>
                  <button
                    className="w-full bg-pink-500 text-white py-2 rounded-xl font-semibold hover:bg-pink-600 transition"
                    onClick={() => dispatch(addToCart({ user: user.email, product }))}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AllProducts;
