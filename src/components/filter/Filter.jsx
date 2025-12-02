import React, { useContext, useState } from "react";
import { IoSearch } from "react-icons/io5";
import myContext from '../../context/data/myContext';

function Filter({ onFiltered }) { // callback to send filtered products
  const { theme, allProducts } = useContext(myContext);
  const [searchValue, setSearchValue] = useState('');
  const [category, setCategory] = useState('all');
  const [price, setPrice] = useState('any-price');

  const handleSearch = () => {
    let filtered = allProducts;

    // Search by title
    if (searchValue.trim() !== '') {
      filtered = filtered.filter(product =>
        product.tittle.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    // Filter by category
    if (category !== 'all') {
      filtered = filtered.filter(product => product.category === category);
    }

    // Filter by price
    if (price !== 'any-price') {
      filtered = filtered.filter(product => Number(product.price) <= Number(price));
    }

    onFiltered(filtered); // send filtered list back to parent
  };

  const handleReset = () => {
    setSearchValue('');
    setCategory('all');
    setPrice('any-price');
    onFiltered(allProducts); // reset to all products
  };

  return (
    <div className="w-full flex justify-center">
      <div className={`rounded p-8 ${theme === 'rgb(223 223 223)' ? "bg-gray-400" : "bg-[oklch(0.31_0_0)]"} w-[1200px] mx-[7rem] my-5`}>
        {/* Search Box with Button */}
        <div className={`flex items-center w-full ${theme === 'rgb(223 223 223)' ? "bg-white" : "bg-gray-500"} rounded p-2 gap-2`}>
          <IoSearch className="text-xl" />
          <input
            type="text"
            value={searchValue}
            placeholder="Search here..."
            className="outline-none border-none w-full bg-transparent p-1"
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>

        {/* Filter Title and Reset */}
        <div className="flex justify-between mt-5">
          <h1 className="font-bold text-lg">Filter</h1>
          <button
            className="font-bold text-blue-600 hover:underline"
            onClick={handleReset}
          >
            Reset Filter
          </button>
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap gap-4 mt-5">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`w-48 ${theme === 'rgb(223 223 223)' ? "bg-white" : "bg-gray-500"} p-2 rounded border-none outline-none`}
          >
            <option value="all">All Categories</option>
            <option value="firstItem">firstItem</option>
            <option value="secondItem">secondItem</option>
            <option value="thirdItem">thirdItem</option>
          </select>

          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={`w-32 ${theme === 'rgb(223 223 223)' ? "bg-white" : "bg-gray-500"} p-2 rounded border-none outline-none`}
          >
            <option value="any-price">Any Price</option>
            <option value="100">100</option>
            <option value="200">200</option>
            <option value="300">300</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Filter;
