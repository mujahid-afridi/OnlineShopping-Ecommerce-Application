import React, { useContext, useState, useEffect } from "react";
import HeroSection from "../../components/heroSection/HeroSection";
import Filter from "../../components/filter/Filter";
import ProductCard from "../../components/productCard/productCard";
import Testimonial from "../../components/testimonial/Testimonial";
import myContext from "../../context/data/myContext";

function Home() {
  const { allProducts } = useContext(myContext);
  const [filteredProducts, setFilteredProducts] = useState(allProducts || []);

  // Keep filteredProducts synced when allProducts changes
  useEffect(() => {
    setFilteredProducts(allProducts || []);
  }, [allProducts]);

  return (
    <>
      <HeroSection />
      <Filter onFiltered={setFilteredProducts} />
      <ProductCard products={filteredProducts} /> {/* Pass filtered products */}
      <Testimonial />
    </>
  );
}

export default Home;
