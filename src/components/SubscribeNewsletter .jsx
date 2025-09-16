import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify/unstyled";

const SubscribeNewsletter = () => {

  const [emailvalue ,seteamilvalue] = useState("");
const navigate =useNavigate();

  const submithandlecheck = ()=>{
    toast.success("Successfully");
      seteamilvalue("")
    alert("succees")
  }
  return (
    <div className="p-10 bg-[#26BAEE]">
  
      <div className="flex items-center gap-2 justify-center">
        <div className="flex flex-col">
          <h2 className="text-3xl font-bold text-white mb-4">Subscribe Newsletter</h2>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="w-250  bg-white    p-3 text-lg border border-gray-300 rounded-md focus:outline-none"
          />
        </div>
        <div>
          <button onClick={submithandlecheck} className="px-8 py-3 mt-13 text-lg bg-white  text-black font-semibold rounded-md">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscribeNewsletter;

