import { handelToggel } from "@/component/aipcalls/Submit";
import Model from "@/component/Model";
import Switchbutton from "@/component/Switchbutton";
import TableRows from "@/component/table/TableRows";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ServiceAssignAdminModal = ({
  modal,
  setModal,
  adminServiceId,
  setAdminServiceId,
  serviceProviderdata,
}: any) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const selectedLabel = serviceProviderdata?.find(
    (item: any) => item.sp_id === adminServiceId
  )?.sp_name;

  const {
    data: adminData,
    setData,
    tableLoader,
  }: any = useGetDataWithPage({
    url: "control_panel/SaAdmin/",
    payload: {
      sp_id: adminServiceId,
      is_service: "True",
    },
  });

  const handelTooggel = async (
    id: any,
    isdeactive: any,
    url: any,
    key: any
  ) => {
    setIsSubmitting(true);
    const toggelValue = await handelToggel({
      id: id,
      isdeactive: !isdeactive,
      url: url,
      idKey: key,
      extrakey: "sp_id",
      extraValue: adminServiceId,
    });

    if (toggelValue?.st) {
      toast.success(toggelValue?.msg);

      setData((prevData: any) =>
        prevData?.map((item: any) =>
          item.admin_id === id
            ? { ...item, is_deactive: !item.is_deactive }
            : item
        )
      );
    } else {
      toast.error(toggelValue?.msg);
    }

    setIsSubmitting(false);
  };

  const isLoading = tableLoader || !adminData || adminData?.length === 0; // 👈 loading condition

  return (
    <Model
      model={modal}
      modeltitle={`${selectedLabel ?? ""} Assign Admin`}
      handleClose={() => {
        setModal(false);
        setAdminServiceId(0);
      }}
    >
      <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-40px)] w-full">
        {/* 🔥 SHOW LOADER WHEN DATA IS LOADING */}
        {isLoading ? (
          <div className="w-full flex justify-center items-center py-8">
            <div className="loader border-4 border-[--border] border-t-[--green] rounded-full w-8 h-8 animate-spin"></div>
          </div>
        ) : (
          <table className="w-full border-collapse border-s-0 border-e-0">
            <thead
              className="bg-[--background] sticky top-0"
              style={{ zIndex: 1 }}
            >
              <tr className="border-b border-[--border]">
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 font-semibold uppercase">
                  Admin
                </th>
                <th className="px-4 py-[7px] text-left text-[--text-color] text-font13 font-semibold uppercase">
                  Assign
                </th>
              </tr>
            </thead>

            <tbody>
              {adminData?.map((item: any, index: number) => (
                <tr
                  className="!border-b !border-[--border] hover:bg-[--background]"
                  key={index}
                >
                  {[
                    item.name,
                    <Switchbutton
                      key={index}
                      id={item.admin_id}
                      isdeactive={item.is_deactive}
                      toggelclick={() =>
                        handelTooggel(
                          item.admin_id,
                          item.is_deactive,
                          "control_panel/admin/serivce-charges/",
                          "admin_id"
                        )
                      }
                      disabled={isSubmitting}
                    />,
                  ].map((value: any, thIndex: number) => (
                    <TableRows
                      key={thIndex}
                      cell={value}
                      thIndex={thIndex}
                      totalHeaders={2}
                      action={false}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Model>
  );
};

export default ServiceAssignAdminModal;

// import { handelToggel } from "@/component/aipcalls/Submit";
// import Model from "@/component/Model";
// import Switchbutton from "@/component/Switchbutton";
// import TableRows from "@/component/table/TableRows";
// import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
// import React, { useState } from "react";
// import toast from "react-hot-toast";

// const ServiceAssignAdminModal = ({
//   modal,
//   setModal,
//   adminServiceId,
//   setAdminServiceId,
// }: {
//   modal: boolean;
//   setModal: React.Dispatch<React.SetStateAction<boolean>>;
//   adminServiceId: any;
//   setAdminServiceId: React.Dispatch<React.SetStateAction<any>>;
// }) => {
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const { data: adminData, setData }: any = useGetDataWithPage({
//     url: "control_panel/SaAdmin/",
//     payload: {
//       sp_id: adminServiceId,
//       is_service: "True",
//     },
//   });

//   const handelTooggel = async (
//     id: any,
//     isdeactive: any,
//     url: any,
//     key: any
//   ) => {
//     setIsSubmitting(true);
//     const toggelValue = await handelToggel({
//       id: id,
//       isdeactive: !isdeactive,
//       url: url,
//       idKey: key,
//       extrakey: "sp_id",
//       extraValue: adminServiceId,
//     });
//     if (toggelValue) {
//       if (toggelValue?.st === true) {
//         toast.success(toggelValue?.msg);
//         setData((prevData: any) => {
//           const updatedResults = prevData?.map((item: any) =>
//             item.admin_id === id
//               ? { ...item, is_deactive: !item.is_deactive }
//               : item
//           );

//           return updatedResults;
//         });
//         setIsSubmitting(false);
//       } else {
//         toast.error(toggelValue?.msg);
//         setIsSubmitting(false);
//       }
//     }
//   };

//   return (
//     <>
//       <Model
//         model={modal}
//         modeltitle="Assign Admin"
//         handleClose={() => {
//           setModal(false);
//           setAdminServiceId(0);
//         }}
//       >
//         <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-40px)] w-full">
//           <table className="w-full border-collapse border-s-0 border-e-0">
//             <thead
//               className="bg-[--background] sticky top-0 "
//               style={{ zIndex: 1 }}
//             >
//               <tr className="border-b border-[--border]">
//                 <th
//                   className={` px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase `}
//                 >
//                   Admin
//                 </th>
//                 <th
//                   className={` px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase `}
//                 >
//                   Assign
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {adminData?.map((item: any, index: number) => (
//                 <tr
//                   className="!border-b !border-[--border] hover:bg-[--background]"
//                   key={index}
//                 >
//                   {[
//                     item.name,
//                     <Switchbutton
//                       key={index}
//                       id={item.admin_id}
//                       isdeactive={item.is_deactive}
//                       toggelclick={() => {
//                         handelTooggel(
//                           item.admin_id,
//                           item.is_deactive,
//                           "control_panel/admin/serivce-charges/",
//                           "admin_id"
//                         );
//                       }}
//                       disabled={isSubmitting}
//                     />,
//                   ].map((value: any, thIndex: number) => (
//                     <TableRows
//                       key={thIndex}
//                       cell={value}
//                       thIndex={thIndex}
//                       totalHeaders={2}
//                       action={false}
//                     />
//                   ))}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </Model>
//     </>
//   );
// };

// export default ServiceAssignAdminModal;

// // import { handelToggel } from "@/component/aipcalls/Submit";
// // import { Button } from "@/component/Buttons/Button";
// // import Model from "@/component/Model";
// // import Switchbutton from "@/component/Switchbutton";
// // import TableRows from "@/component/table/TableRows";
// // import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
// // import React from "react";
// // import toast from "react-hot-toast";

// // const ServiceAssignAdminModal = ({
// //   modal,
// //   setModal,
// //   adminServiceId,
// //   setAdminServiceId,
// // }: {
// //   modal: boolean;
// //   setModal: React.Dispatch<React.SetStateAction<boolean>>;
// //   adminServiceId: any;
// //   setAdminServiceId: React.Dispatch<React.SetStateAction<any>>;
// // }) => {
// //   const { data: adminData, setData }: any = useGetDataWithPage({
// //     url: "control_panel/SaAdmin/",
// //     payload: {
// //       sp_id: adminServiceId,
// //       is_service: "True",
// //     },
// //   });

// //   const handelTooggel = async (
// //     id: any,
// //     isdeactive: any,
// //     url: any,
// //     key: any
// //   ) => {
// //     const toggelValue = await handelToggel({
// //       id: id,
// //       isdeactive: !isdeactive,
// //       url: url,
// //       idKey: key,
// //     });
// //     if (toggelValue) {
// //       if (toggelValue?.st === true) {
// //         toast.success(toggelValue?.msg);
// //         setData((prevData: any) => {
// //           const updatedResults = prevData?.map((item: any) =>
// //             item.sp_id === id
// //               ? { ...item, is_deactive: !item.is_deactive }
// //               : item
// //           );

// //           return updatedResults;
// //         });
// //       } else {
// //         toast.error(toggelValue?.msg);
// //       }
// //     }
// //   };

// //   return (
// //     <>
// //       <form>
// //         <Model
// //           model={modal}
// //           modeltitle="Assign Admin"
// //           handleClose={() => {
// //             setModal(false);
// //             setAdminServiceId(0);
// //           }}
// //         >
// //           <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-40px)] w-full">
// //             <table className="w-full border-collapse border-s-0 border-e-0">
// //               <thead
// //                 className="bg-[--background] sticky top-0 "
// //                 style={{ zIndex: 1 }}
// //               >
// //                 <tr className="border-b border-[--border]">
// //                   <th
// //                     className={` px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase `}
// //                   >
// //                     Admin
// //                   </th>
// //                   <th
// //                     className={` px-4 py-[7px] text-left text-[--text-color] text-font13 border-[--border] whitespace-nowrap font-semibold uppercase `}
// //                   >
// //                     Assign
// //                   </th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {adminData?.map((item: any, index: number) => (
// //                   <tr
// //                     className="!border-b !border-[--border] hover:bg-[--background]"
// //                     key={index}
// //                   >
// //                     {[
// //                       item.name,
// //                       <Switchbutton
// //                         key={index}
// //                         id={item.admin_id}
// //                         isdeactive={item.is_deactive}
// //                         toggelclick={
// //                           () => {
// //                             handelTooggel(
// //                               item.admin_id,
// //                               item.is_deactive,
// //                               "control_panel/SaAdmin/",
// //                               "admin_id"
// //                             );
// //                             // setData((prevData: any) => {
// //                             //   const updatedResults = prevData?.map(
// //                             //     (items: any) =>
// //                             //       items.admin_id === item.admin_id
// //                             //         ? {
// //                             //             ...items,
// //                             //             is_deactive: !items.is_deactive,
// //                             //           }
// //                             //         : items
// //                             //   );
// //                             //   return updatedResults;
// //                             // });
// //                             // setAssignAdminModel(true);
// //                           }
// //                           // Number(item?.related_id) > 0
// //                           //   ? () => {
// //                           //       toast.error("Service provider is related");
// //                           //     }
// //                           //   : () =>
// //                           //       handelTooggel(
// //                           //         item.sp_id,
// //                           //         item.is_deactive,
// //                           //         "control_panel/ServiceProvider/",
// //                           //         "sp_id"
// //                           //       )
// //                         }
// //                       />,
// //                     ].map((value: any, thIndex: number) => (
// //                       <TableRows
// //                         key={thIndex}
// //                         cell={value}
// //                         thIndex={thIndex}
// //                         totalHeaders={2}
// //                         action={false}
// //                       />
// //                     ))}
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //           {/* <div className="flex justify-center gap-2 p-4">
// //             <button
// //               onClick={() => {
// //                 setModal(false);
// //                 setAdminServiceId(0);
// //               }}
// //               className="button w-full"
// //             >
// //               Close
// //             </button>
// //             {/* <Button
// //               clearValue="Cancel"
// //               handleClear={() => {
// //                 setModal(false);
// //                 // setCredentialsItem({});
// //                 // reset();
// //               }}
// //               //   isSubmitting={isSubmitting}
// //             /> *
// //           </div> */}
// //         </Model>
// //       </form>
// //     </>
// //   );
// // };

// // export default ServiceAssignAdminModal;
