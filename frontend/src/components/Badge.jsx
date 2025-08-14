import React from "react";

const Badge = () => {
  return (
    <>
      <div className="w-full flex justify-center">
        <div className="bg-gray-200 hover:bg-gray-300  transition-bg duration-300 mt-40 w-fit flex items-center justify-center px-3.5 py-1.5 gap-x-2 cursor-pointer text-md font-semibold rounded-full">
          <span>QSBS just got better in July 2025</span>
          <svg width="20" height="20" fill="none">
            <path
              stroke="#1E1F25"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-opacity=".5"
              stroke-width="1.25"
              d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"
            ></path>
          </svg>
        </div>
      </div>{" "}
    </>
  );
};

export default Badge;
