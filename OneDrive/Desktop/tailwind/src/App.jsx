import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getData } from "./redux/feature/product/productSlice";
import Box from "./Components/Box";

const App = () => {
  const dispatch = useDispatch();

  const { productData } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getData());
  }, []);

  return (
    <div className="flex flex-wrap w-[80%] m-auto gap-[5px]">
      {
        productData && productData.map((item) => <Box key={item.id} product={item}/>)
      }
    </div>
  );
};

export default App;
