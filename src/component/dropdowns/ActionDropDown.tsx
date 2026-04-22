import { useOutsideClick } from "@prismane/core/hooks";
import Link from "next/link";
import React, { useRef } from "react";

const ActionDropDown = ({
  actionDropDown,
  setActionDorpDown,
  id,
  item,

  // Update props
  updateModal = null,
  setUpdateModal = () => {},
  updateLabel = null,
  setItem = () => {},

  // Update URL props
  updateUrlLabel = null,
  updateUrl = "",

  // View URL props
  viewUrlLabel = null,
  viewUrl = "",

  // Delete props
  deleteLabel = null,
  deleteModel = null,
  setDeleteModel = () => {},

  // Extra button
  extraBtn = null,
  handelExtraBtn = () => {},

  // Approve / Reject
  approveLabel = null,
  rejectLabel = null,
  approveModel = null,
  setApproveModel = () => {},
  rejectModel = null,
  setRejectModel = () => {},
  setId = () => {},

  // NEW – Wave off / Change limit
  waveOffLabel = null,
  handleWaveOff = () => {},
  changeLimitLabel = null,
  handleChangeLimit = () => {},

  // Parent state for closing dropdown
  setActionOpen = () => {},

  children,
}: any) => {
  const ref = useRef(null);

  // Outside click -> close dropdown
  useOutsideClick(ref, () => {
    setActionDorpDown(false);
    setActionOpen(false);
  });

  const handleUpdate = () => {
    if (setId) setId(id);
    setItem(item);
    setUpdateModal(!updateModal);
    setActionOpen(false);
  };

  const handleDeleteClick = () => {
    if (setId) setId(id);
    setDeleteModel(!deleteModel);
    setActionOpen(false);
  };

  const handleApproveClick = () => {
    setId(id);
    setApproveModel(true);
    setActionOpen(false);
  };

  const handleRejectClick = () => {
    setId(id);
    setRejectModel(true);
    setActionOpen(false);
  };

  return (
    <div
      ref={ref}
      className="absolute top-[30px] z-[1] right-0 bg-[--white] drop-shadow-xl border border-[--border] min-w-[130px]"
    >
      <ul className="m-0 p-0">
        {/* UPDATE */}
        {updateLabel && (
          <li
            onClick={handleUpdate}
            className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
          >
            {updateLabel}
          </li>
        )}

        {/* UPDATE URL */}
        {updateUrlLabel && (
          <li className="border-b border-[--border] hover:bg-[--background]">
            <Link
              href={updateUrl}
              className="flex justify-center items-center w-full py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
            >
              {updateUrlLabel}
            </Link>
          </li>
        )}

        {/* VIEW URL */}
        {viewUrlLabel && (
          <li className="border-b border-[--border] hover:bg-[--background]">
            <Link
              href={viewUrl}
              className="flex justify-center items-center w-full py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
            >
              {viewUrlLabel}
            </Link>
          </li>
        )}

        {/* EXTRA BTN */}
        {extraBtn && (
          <li
            onClick={handelExtraBtn}
            className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
          >
            {extraBtn}
          </li>
        )}

        {/* Wave Off */}
        {waveOffLabel && (
          <li
            onClick={handleWaveOff}
            className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
          >
            {waveOffLabel}
          </li>
        )}

        {/* Change Limit */}
        {changeLimitLabel && (
          <li
            onClick={handleChangeLimit}
            className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
          >
            {changeLimitLabel}
          </li>
        )}

        {/* APPROVE */}
        {approveLabel && (
          <li
            onClick={handleApproveClick}
            className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
          >
            {approveLabel}
          </li>
        )}

        {/* REJECT */}
        {rejectLabel && (
          <li
            onClick={handleRejectClick}
            className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
          >
            {rejectLabel}
          </li>
        )}

        {/* DELETE */}
        {deleteLabel && (
          <li
            onClick={handleDeleteClick}
            className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
          >
            {deleteLabel}
          </li>
        )}

        {children}
      </ul>
    </div>
  );
};

export default ActionDropDown;

// import { useOutsideClick } from "@prismane/core/hooks";
// import Link from "next/link";
// import React, { useRef } from "react";

// const ActionDropDown = ({
//   actionDropDown,
//   setActionDorpDown,
//   updateModal,
//   setUpdateModal,
//   setId,
//   id,
//   setItem,
//   item,
//   updateLabel,
//   deleteLabel,
//   updateUrlLabel,
//   updateUrl,
//   viewUrlLabel,
//   viewUrl,
//   deleteModel,
//   setDeleteModel,
//   handelExtraBtn,
//   extraBtn,
//   approveLabel,
//   rejectLabel,
//   approveModel,
//   setApproveModel,
//   rejectModel,
//   setRejectModel,

//   // NEW ADDED
//   waveOffLabel,
//   handleWaveOff,
//   changeLimitLabel,
//   handleChangeLimit,

//   children,
// }: any) => {
//   const ref = useRef(null);

//   useOutsideClick(ref, () => {
//     setActionDorpDown(false);
//   });

//   const handelUpdate = () => {
//     setUpdateModal(!updateModal);
//     if (setId) setId(id);
//     setItem(item);
//   };

//   const handleDeleteClick = () => {
//     if (setId) setId(id);
//     setDeleteModel(!deleteModel);
//   };

//   return (
//     <div
//       className="absolute top-[30px] z-[1] right-0 bg-[--white] drop-shadow-xl border border-[--border] min-w-[130px]"
//       ref={ref}
//     >
//       <ul className="m-0 p-0">
//         {/* UPDATE */}
//         {updateLabel && (
//           <li
//             onClick={handelUpdate}
//             className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
//           >
//             {updateLabel}
//           </li>
//         )}

//         {/* UPDATE URL */}
//         {updateUrlLabel && (
//           <li className="border-b border-[--border] hover:bg-[--background]">
//             <Link
//               href={updateUrl}
//               className="flex justify-center items-center w-full py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
//             >
//               {updateUrlLabel}
//             </Link>
//           </li>
//         )}

//         {/* VIEW URL */}
//         {viewUrlLabel && (
//           <li className="border-b border-[--border] hover:bg-[--background]">
//             <Link
//               href={viewUrl}
//               className="flex justify-center items-center w-full py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
//             >
//               {viewUrlLabel}
//             </Link>
//           </li>
//         )}

//         {/* EXTRA BTN */}
//         {extraBtn && (
//           <li
//             onClick={handelExtraBtn}
//             className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
//           >
//             {extraBtn}
//           </li>
//         )}

//         {/* 🚀 NEW — Wave Off */}
//         {waveOffLabel && (
//           <li
//             onClick={handleWaveOff}
//             className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
//           >
//             {waveOffLabel}
//           </li>
//         )}

//         {/* ⚡ NEW — Change Limit */}
//         {changeLimitLabel && (
//           <li
//             onClick={handleChangeLimit}
//             className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
//           >
//             {changeLimitLabel}
//           </li>
//         )}

//         {/* DELETE */}
//         {deleteLabel && (
//           <li
//             onClick={handleDeleteClick}
//             className="border-b border-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize"
//           >
//             {deleteLabel}
//           </li>
//         )}

//         {children}
//       </ul>
//     </div>
//   );
// };

// export default ActionDropDown;

// import { useOutsideClick } from "@prismane/core/hooks";
// import Link from "next/link";
// import React, { useRef } from "react";

// const ActionDropDown = ({
//   actionDropDown,
//   setActionDorpDown,
//   updateModal,
//   setUpdateModal,
//   setId,
//   id,
//   setItem,
//   item,
//   updateLabel,
//   deleteLabel,
//   updateUrlLabel,
//   updateUrl,
//   viewUrlLabel,
//   viewUrl,
//   deleteModel,
//   setDeleteModel,
//   handelExtraBtn,
//   extraBtn,
//   children,
// }: any) => {
//     const ref = useRef(null);
//   useOutsideClick(ref, () => {
//     setActionDorpDown(!actionDropDown);
//   });

//   const handelUpdate = () => {
//     setUpdateModal(!updateModal);
//     if (setId) {
//       setId(id);
//     }
//     setItem(item);
//   };

//   const handleDeleteClick = () => {
//     setId(id);
//     setDeleteModel(!deleteModel);
//   };

//   return (
//     <>
//       <div
//         className="absolute top-[30px] z-[1] right-0 bg-[--white] drop-shadow-xl  border border-[--border] min-w-[110px] "
//         ref={ref}
//       >
//         <ul className="m-0 p-0">
//           {updateLabel && (
//             <li
//               onClick={() => handelUpdate()}
//               className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
//             >
//               {updateLabel}
//             </li>
//           )}
//           {updateUrlLabel && (
//             <li className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center  text-font13 text-[--text-color] font-medium capitalize text-center">
//               <Link
//                 href={updateUrl}
//                 className="flex justify-center items-center w-full py-[6px] px-2"
//               >
//                 {updateUrlLabel}
//               </Link>
//             </li>
//           )}
//           {viewUrlLabel && (
//             <li className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center  text-font13 text-[--text-color] font-medium capitalize text-center">
//               <Link
//                 href={viewUrl}
//                 className="flex justify-center items-center w-full py-[6px] px-2"
//               >
//                 {viewUrlLabel}
//               </Link>
//             </li>
//           )}

//           {extraBtn && (
//             <li
//               onClick={handelExtraBtn}
//               className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
//             >
//               {extraBtn}
//             </li>
//           )}
//           {deleteLabel && (
//             <li
//               onClick={() => handleDeleteClick()}
//               className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
//             >
//               <button type="button" className="capitalize">
//                 {deleteLabel}
//               </button>
//             </li>
//           )}
//           {children}
//         </ul>
//       </div>
//     </>
//   );
// };

// export default ActionDropDown;
