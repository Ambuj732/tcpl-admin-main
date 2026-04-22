"use client";
import Link from "next/link";
import React from "react";
import { useFormStatus } from "react-dom";
import btnloader from "@/img/tcplBtnLoader.gif";
import Image from "next/image";

function Breadcurm({
  title,
  previewbtn,
  submitbtn,
  mainlink,
  secondlink,
  thirdlink,
  prebtn,
  addbtn,
  handleTabClick,
  url,
  urlbtn,
  clearbtn,
  handleSubmit,
  backbtn,
  backurl,
  updatebtn,
  editbtn,
  handleUpdateClick,
  handleClear,
  isSubmitting,
  nextbtn,
  nextType,
  importbtn,
  exportbtn,
  demoexportbtn,
  handleDemoExportClick,
  handleImportClick,
  handleExportClick,

  // New Admin info props
  adminName,
  adminContact,
  adminEmail,
  companyName,
  isExporting,
  isDemoExporting,
}: any) {
  const limitText = (text: string, limit = 20) => {
    if (!text) return "";
    return text.length > limit ? text.substring(0, limit) + "..." : text;
  };

  return (
    <div className="w-full border-[--border] border-b px-3 py-[5px] bg-[--bg-white]">
      <div className="w-full flex justify-between items-center">
        {/* LEFT SIDE */}
        <div className="float-start">
          <h3 className="text-[--text-color] text-font15 md:text-font18 font-semibold capitalize">
            {title}
          </h3>
          <div className="w-full hidden md:block">
            <ul className="flex gap-x-[2px]">
              <li className="text-[--text-color] text-font11 font-normal capitalize">
                {mainlink}
              </li>
              <li className="text-[--text-color] text-font11 font-normal capitalize">
                {secondlink}
              </li>
              <li className="text-[--green] text-font11 font-normal capitalize">
                {thirdlink}
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="float-end flex items-center gap-6">
          {/* ADMIN INFO */}
          <div className="text-right hidden md:block leading-[16px]">
            <div className="flex gap-x-2 divide-x divide-[--border]">
              {/* LEFT BLOCK */}
              <div>
                {adminName && (
                  <div className="relative group">
                    <p className="text-[--green] text-font15 font-semibold capitalize truncate w-[150px]">
                      {limitText(adminName)}
                    </p>

                    {/* Tooltip */}
                    <div className="absolute right-0 top-[100%] mt-1 hidden group-hover:block bg-gray-700 text-white text-xs p-1 rounded z-20 whitespace-nowrap">
                      {adminName}
                    </div>
                  </div>
                )}

                {adminContact && (
                  <div className="relative group">
                    <p className="text-[--text-color] text-font13 truncate w-[150px]">
                      {limitText(adminContact)}
                    </p>

                    {/* Tooltip */}
                    <div className="absolute right-0 top-[100%] mt-1 hidden group-hover:block bg-gray-700 text-white text-xs p-1 rounded z-20 whitespace-nowrap">
                      {adminContact}
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT BLOCK */}
              <div className="pl-1">
                {adminEmail && (
                  <div className="relative group">
                    <p className="text-[--text-color] text-font13 truncate w-[150px]">
                      {limitText(adminEmail)}
                    </p>

                    {/* Tooltip */}
                    <div className="absolute right-0 top-[100%] mt-1 hidden group-hover:block bg-gray-700 text-white text-xs p-1 rounded z-20 whitespace-nowrap">
                      {adminEmail}
                    </div>
                  </div>
                )}

                {companyName && (
                  <div className="relative group">
                    <p className="text-[--text-color] text-font13 capitalize truncate w-[150px]">
                      {limitText(companyName)}
                    </p>

                    {/* Tooltip */}
                    <div className="absolute right-0 top-[100%] mt-1 hidden group-hover:block bg-gray-700 text-white text-xs p-1 rounded z-20 whitespace-nowrap">
                      {companyName}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="">
            <ul className="gap-2 flex items-center">
              {importbtn && (
                <li>
                  <button
                    type="button"
                    className="button"
                    onClick={handleImportClick}
                  >
                    {importbtn}
                  </button>
                </li>
              )}

              {/* {exportbtn && (
                <li>
                  <button
                    type="button"
                    className="button"
                    onClick={handleExportClick}
                  >
                    {exportbtn}
                  </button>
                </li>
              )} */}
              {exportbtn && (
                <button
                  type="button"
                  className="button uppercase bg-orange-button hover:opacity-80 px-3 py-[8px] text-white text-[14px] font-semibold rounded-[2px] transition-all ease-in duration-300 cursor-pointer disabled:opacity-50"
                  onClick={handleExportClick}
                  disabled={isExporting}
                >
                  {isExporting ? "Exporting..." : exportbtn}
                </button>
              )}
              {demoexportbtn && (
                <button
                  type="button"
                  className="button uppercase bg-orange-button hover:opacity-80 px-3 py-[8px] text-white text-[14px] font-semibold rounded-[2px] transition-all ease-in duration-300 cursor-pointer disabled:opacity-50"
                  onClick={handleDemoExportClick}
                  disabled={isDemoExporting}
                >
                  {isDemoExporting ? "Exporting..." : demoexportbtn}
                </button>
              )}
              {/* {demoexportbtn && (
                <li>
                  <button
                    type="button"
                    className="button mr-14"
                    onClick={handleDemoExportClick}
                  >
                    {demoexportbtn}
                  </button>
                </li>
              )} */}

              {clearbtn && (
                <li>
                  <button
                    type="button"
                    className="button"
                    onClick={handleClear}
                  >
                    {clearbtn}
                  </button>
                </li>
              )}

              {prebtn && (
                <li>
                  <button type="button" className="button">
                    {previewbtn}
                  </button>
                </li>
              )}

              {nextbtn && (
                <li>
                  <button type={nextType} className="button">
                    {nextbtn}
                  </button>
                </li>
              )}

              {submitbtn && (
                <li>
                  <button
                    type="submit"
                    className="button w-[77px]"
                    onClick={handleSubmit}
                  >
                    {isSubmitting ? (
                      <div className="flex justify-center items-center w-full">
                        <Image
                          src={btnloader}
                          alt="btnloader"
                          width={0}
                          height={0}
                          className="w-[20px] h-[21px]"
                        />
                      </div>
                    ) : (
                      submitbtn
                    )}
                  </button>
                </li>
              )}

              {urlbtn && (
                <li>
                  <Link href={`${url}`} className="button webkit">
                    {urlbtn}
                  </Link>
                </li>
              )}

              {addbtn && (
                <li>
                  <button
                    type="button"
                    className="button"
                    onClick={handleTabClick}
                  >
                    {addbtn}
                  </button>
                </li>
              )}

              {updatebtn && (
                <li>
                  <button
                    type="button"
                    className="button"
                    onClick={handleUpdateClick}
                  >
                    {updatebtn}
                  </button>
                </li>
              )}

              {backbtn && (
                <li>
                  <Link href={`${backurl}`} className="button">
                    {backbtn}
                  </Link>
                </li>
              )}

              {editbtn && (
                <li>
                  <button type="button" className="button">
                    {editbtn}
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Breadcurm;

// "use client";
// import Link from "next/link";
// import React from "react";
// import { useFormStatus } from "react-dom";
// import btnloader from "@/img/tcplBtnLoader.gif";
// import Image from "next/image";

// function Breadcurm({
//   title,
//   previewbtn,
//   submitbtn,
//   mainlink,
//   secondlink,
//   thirdlink,
//   prebtn,
//   addbtn,
//   handleTabClick,
//   url,
//   urlbtn,
//   clearbtn,
//   handleSubmit,
//   backbtn,
//   backurl,
//   updatebtn,
//   editbtn,
//   handleUpdateClick,
//   handleClear,
//   isSubmitting,
//   nextbtn,
//   nextType,
//   importbtn,
//   exportbtn,
//   handleImportClick,
//   handleExportClick,
// }: any) {
//   return (
//     <div className="w-full border-[--border] border-b px-3 py-[5px] bg-[--bg-white]">
//       <div className="w-full flex justify-between items-center">
//         <div className="float-start">
//           <h3 className="text-[--text-color] text-font15 md:text-font18 font-semibold capitalize">
//             {title}
//           </h3>
//           <div className="w-full hidden md:block">
//             <ul className="flex gap-x-[2px]">
//               <li className="text-[--text-color] text-font11 font-normal capitalize">
//                 {mainlink}
//               </li>
//               <li className="text-[--text-color] text-font11 font-normal capitalize">
//                 {secondlink}
//               </li>
//               <li className="text-[--green] text-font11 font-normal capitalize">
//                 {thirdlink}
//               </li>
//             </ul>
//           </div>
//         </div>
//         <div className="float-end">
//           <div className="w-full">
//             <ul className="gap-2 flex items-center">
//               {importbtn && (
//                 <li>
//                   <button
//                     type="button"
//                     className="button"
//                     onClick={handleImportClick}
//                   >
//                     {importbtn}
//                   </button>
//                 </li>
//               )}

//               {exportbtn && (
//                 <li>
//                   <button
//                     type="button"
//                     className="button"
//                     onClick={handleExportClick}
//                   >
//                     {exportbtn}
//                   </button>
//                 </li>
//               )}

//               {clearbtn && (
//                 <li>
//                   <button
//                     type="button"
//                     className="button"
//                     onClick={handleClear}
//                   >
//                     {clearbtn}
//                   </button>
//                 </li>
//               )}
//               {prebtn && (
//                 <li>
//                   <button type="button" className="button">
//                     {previewbtn}
//                   </button>
//                 </li>
//               )}
//               {nextbtn && (
//                 <li>
//                   <button type={nextType} className="button">
//                     {nextbtn}
//                   </button>
//                 </li>
//               )}
//               {submitbtn && (
//                 <li>
//                   <button
//                     type="submit"
//                     className="button w-[77px]"
//                     onClick={handleSubmit}
//                   >
//                     {isSubmitting ? (
//                       <div className="flex justify-center items-center w-full">
//                         <Image
//                           src={btnloader}
//                           alt="btnloader"
//                           width={0}
//                           height={0}
//                           className="w-[20px] h-[21px]"
//                         />
//                       </div>
//                     ) : (
//                       submitbtn
//                     )}
//                   </button>
//                 </li>
//               )}
//               {urlbtn && (
//                 <li>
//                   <Link href={`${url}`} className="button webkit">
//                     {urlbtn}
//                   </Link>
//                 </li>
//               )}
//               {addbtn && (
//                 <li>
//                   <button
//                     type="button"
//                     className="button"
//                     onClick={handleTabClick}
//                   >
//                     {addbtn}
//                   </button>
//                 </li>
//               )}
//               {updatebtn && (
//                 <li>
//                   <button
//                     type="button"
//                     className="button"
//                     onClick={handleUpdateClick}
//                   >
//                     {updatebtn}
//                   </button>
//                 </li>
//               )}
//               {backbtn && (
//                 <li>
//                   <Link href={`${backurl}`} className="button">
//                     {backbtn}
//                   </Link>
//                 </li>
//               )}
//               {editbtn && (
//                 <li>
//                   <button type="button" className="button">
//                     {editbtn}
//                   </button>
//                 </li>
//               )}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Breadcurm;
