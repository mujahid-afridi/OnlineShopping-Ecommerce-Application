// import React, { useEffect } from "react"
// import myContext from "../../context/data/myContext"
// import { useContext } from "react"
// import {useSelector, useDispatch} from 'react-redux'
// import { addToCart } from "../../redux/cartSlice"

// function ProductCard(){
//   const {theme,  getProductsFromDB} = useContext(myContext)
//   const dispatch = useDispatch()
//   let allProducts = JSON.parse(localStorage.getItem('products'))
//   const selector = useSelector(state=> state.cart.items)
//   const user = JSON.parse(localStorage.getItem('user'))//get current user

//   useEffect(()=>{
//     localStorage.setItem("cartItems", JSON.stringify(selector))
//   },[selector])

//   useEffect(()=>{
//     getProductsFromDB()
//   },[])


//   return (
//    <div className="w-full flex justify-center" >
//      <div className="w-[1460px] mx-[2rem] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[12px]">
//       {allProducts && allProducts.map((product,index)=>{
//         return <div key={index} className={`w-[90%] h-full p-[10px] border-1 rounded-xl border-gray-800  ${theme == "rgb(223 223 223)"? "bg-gray-400" : "bg-[oklch(0.31_0_0)]"} m-auto`}>
//           <div>
//             <img src={product.url} alt="product image" className="w-[100%] object-cover rounded"/>
//           </div>
//           <div className="py-[1rem]">
//             <p>{product.category}</p>
//             <h1 className="text-xl font-bold">{product.tittle}</h1>
//             <p className="my-[10px]">${product.price}</p>
//             <button className="w-full bg-pink-500 rounded-xl p-[10px] cursor-pointer" onClick={()=> {
//               console.log('addToCart btn clicked')
//               dispatch(addToCart({"user": user.email, "product":product}))
//             }}>Add to cart</button>
//           </div> 
//         </div> 
//       })}
      
//     </div>
//    </div>
//   )
// }
// export default ProductCard





import React, { useEffect } from "react";
import myContext from "../../context/data/myContext";
import { useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";

function ProductCard() {
  const { theme, getProductsFromDB } = useContext(myContext);
  const dispatch = useDispatch();
  let allProducts = JSON.parse(localStorage.getItem('products'));
  const selector = useSelector(state => state.cart.items);
  const user = JSON.parse(localStorage.getItem('user')); // get current user

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(selector));
  }, [selector]);

  useEffect(() => {
    getProductsFromDB();
  }, []);

  return (
    <div className="w-full flex justify-center">
      <div className="w-[1460px] mx-[2rem] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allProducts && allProducts.map((product, index) => (
          <div
            key={index}
            className={`w-[95%] h-full p-4 border rounded-2xl shadow-lg transition-transform hover:scale-105 ${theme === "rgb(223 223 223)" ? "bg-gray-400 border-gray-300" : "bg-[oklch(0.31_0_0)] border-gray-700"} m-auto`}
          >
            <div className="overflow-hidden rounded-xl">
              <img src={product.url} alt="product" className="w-full h-48 object-cover transition-transform hover:scale-110" />
            </div>
            <div className="py-4 flex flex-col gap-2">
              <p className="text-sm text-gray-500">{product.category}</p>
              <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">{product.tittle}</h1>
              <p className="my-2 text-md font-semibold text-pink-600">${product.price}</p>
              <button className="w-full bg-pink-500 text-white py-2 rounded-xl font-semibold hover:bg-pink-600 transition" onClick={() => {
                const userCart = selector.find(item => item.user === user.email);
                const alreadyInCart = userCart?.productList?.some(
                  p => p.id === product.id
                );
                if (alreadyInCart) {
                  alert("This product is already in your cart!");
                  return;
                }
                dispatch(addToCart({ user: user.email, product }));
                }}>
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCard;
