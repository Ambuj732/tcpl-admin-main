import React from "react";
import { IoMdClose } from "react-icons/io";

const paginationOptions = [20, 30, 50, 100];

function SortingFilter({
  filter,
  setFilter,
  page_size,
  setPage_size,
}: {
  filter: boolean;
  setFilter: React.Dispatch<React.SetStateAction<boolean>>;
  page_size: number;
  setPage_size: React.Dispatch<React.SetStateAction<number>>;
}) {
  return (
    <>
      {filter && (
        <div className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full md:hidden md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700">
          <div className="max-w-[220px] w-full bg-[--bg-white] border-e border-[--border] h-full left-0 top-0 bottom-0 fixed block z-[30]">
            <div className="bg-[--text-color] flex justify-between items-center w-full">
              <h4 className="text-[--bg-white] text-font13 font-normal px-3 py-2 uppercase">
                Filter
              </h4>
              <div className="w-[36px] bg-[--bg-white] h-[35px] flex justify-center items-center">
                <IoMdClose
                  className="text-font16 text-[--text-color]"
                  onClick={() => setFilter(!filter)}
                />
              </div>
            </div>
            <div className="w-full px-3 py-3 border-b border-[--border]">
              <h4 className="text-[--text-color] text-font14 font-medium capitalize mb-3">
                Pagination
              </h4>
              {paginationOptions.map((size) => (
                <div className="flex items-center mb-3" key={size}>
                  <input
                    id={`radio-${size}`}
                    type="radio"
                    value={size}
                    name="pagination-radio"
                    checked={page_size === size}
                    onChange={() => {
                      setPage_size(size);
                      setFilter(!filter);
                    }}
                    className="w-4 h-4 text-[--green] bg-gray-100 border-gray-300 focus:ring-[--green] focus:ring-2"
                  />
                  <label
                    htmlFor={`radio-${size}`}
                    className="ms-2 text-font14 font-medium text-[--text-color]"
                  >
                    {size}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SortingFilter;

// import React, { useState } from "react";
// import { IoMdClose } from "react-icons/io";

// function SortingFilter({
//   filter,
//   setFilter,
//   page_size,
//   setPage_size,
// }: {
//   filter: boolean;
//   setFilter: React.Dispatch<React.SetStateAction<boolean>>;
//   page_size: number;
//   setPage_size: React.Dispatch<React.SetStateAction<number>>;
// }) {
//   // const [filter, setFilter] = useState(false);
//   return (
//     <>
//       {filter && (
//         <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full md:hidden md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
//           <div className="max-w-[220px] w-full bg-[--bg-white]  border-e border-[--border] h-full left-0 top-0 bottom-0 fixed block  z-[30]">
//             <div className="bg-[--text-color] flex justify-between items-center w-full">
//               <h4 className="text-[--bg-white] text-font13 font-normal px-3 py-2 uppercase">
//                 Filter
//               </h4>
//               <div className="w-[36px] bg-[--bg-white] h-[35px] flex justify-center items-center">
//                 <IoMdClose
//                   className="text-font16 text-[--text-color] "
//                   onClick={() => setFilter(!filter)}
//                 />
//               </div>
//             </div>
//             <div className="w-full px-3 py-3 border-b border-[--border]">
//               <h4 className="text-[--text-color] text-font14 font-medium capitalize mb-3">
//                 pagination
//               </h4>

//               <div className="flex items-center mb-3">
//                 <input
//                   id="default-radio-1"
//                   type="radio"
//                   value=""
//                   name="default-radio"
//                   className="w-4 h-4 text-[--green] bg-gray-100 border-gray-300 focus:ring-[--green] focus:ring-2 "
//                 />
//                 <label className="ms-2 text-font14 font-medium text-[--text-color]">
//                   20
//                 </label>
//               </div>
//               <div className="flex items-center mb-3">
//                 <input
//                   checked
//                   id="default-radio-2"
//                   type="radio"
//                   value=""
//                   name="default-radio"
//                   className="w-4 h-4 text-[--green] bg-gray-100 border-gray-300 focus:ring-[--green] focus:ring-2 "
//                 />
//                 <label className="ms-2 text-font14 font-medium text-[--text-color]">
//                   30
//                 </label>
//               </div>
//               <div className="flex items-center mb-3">
//                 <input
//                   id="default-radio-3"
//                   type="radio"
//                   value=""
//                   name="default-radio"
//                   className="w-4 h-4 text-[--green] bg-gray-100 border-gray-300 focus:ring-[--green] focus:ring-2 "
//                 />
//                 <label className="ms-2 text-font14 font-medium text-[--text-color]">
//                   50
//                 </label>
//               </div>
//               <div className="flex items-center">
//                 <input
//                   id="default-radio-4"
//                   type="radio"
//                   value=""
//                   name="default-radio"
//                   className="w-4 h-4 text-[--green] bg-gray-100 border-gray-300 focus:ring-[--green] focus:ring-2 "
//                 />
//                 <label className="ms-2 text-font14 font-medium text-[--text-color]">
//                   100
//                 </label>
//               </div>
//             </div>
//             {/* <div className="w-full px-3 py-3 border-b border-[--border]">
//               <h4 className="text-[--text-color] text-font14 font-medium capitalize mb-3">
//                 select
//               </h4>

//               <div className="flex items-center mb-3">
//                 <input
//                   id="default-radio-1"
//                   type="radio"
//                   value=""
//                   name="default-radio"
//                   className="w-4 h-4 text-[--green] bg-gray-100 border-gray-300 focus:ring-[--green]  focus:ring-2 "
//                 />
//                 <label className="ms-2 text-font14 font-medium text-[--text-color] capitalize">
//                   export
//                 </label>
//               </div>
//               <div className="flex items-center">
//                 <input
//                   checked
//                   id="default-radio-2"
//                   type="radio"
//                   value=""
//                   name="default-radio"
//                   className="w-4 h-4 text-[--green] bg-gray-100 border-gray-300 focus:ring-[--green] focus:ring-2 "
//                 />
//                 <label className="ms-2 text-font14 font-medium text-[--text-color] capitalize">
//                   delete
//                 </label>
//               </div>
//             </div> */}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default SortingFilter;
