import React from "react";

const Box = ({product}) => {
    console.log(product);
    
  return (
    <div className=" w-[300px] h-[370px] shadow-lg hover:shadow-indigo-500/50">
      <img
        className="w-full h-[200px] object-cover"
        src={product.image}
        alt=""
      />
     <div className="flex  flex-col p-[10px] gap-[10px]">
         <h3>{product.title.split("").slice(0,15).join("")} ...</h3>
      <p>description</p>
      <span>price:10$</span>
      <button
        className="bg-blue-600 p-[10px] cursor-pointer
         rounded-[5px] text-white hover:bg-white hover:text-blue-600  ease-in duration-300 border border-blue-600 active:bg-green-600 " 
      >
        Mehsula get
      </button>
     </div>
    </div>
  );
};

export default Box;
