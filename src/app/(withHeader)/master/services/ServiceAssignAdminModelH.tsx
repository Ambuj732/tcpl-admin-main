import { handelToggel } from "@/component/aipcalls/Submit";
import Model from "@/component/Model";
import Switchbutton from "@/component/Switchbutton";
import TableRows from "@/component/table/TableRows";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ServiceAssignAdminModalH = ({
  modal,
  setModal,
  adminServiceId,
  setAdminServiceId,
  serviceProviderdata,
  serviceId,
}: any) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const selectedLabel = serviceProviderdata?.find(
    (item: any) => item.sp_id === adminServiceId,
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
  console.log("adminData::: ", adminData);

  //   const handelTooggel = async (
  //     id: any,
  //     isdeactive: any,
  //     url: any,
  //     key: any,
  //   ) => {
  //     setIsSubmitting(true);
  //     const toggelValue = await handelToggel({
  //       id: id,
  //       isdeactive: !isdeactive,
  //       url: url,
  //       idKey: key,
  //       extrakey: "sp_id" ,
  //       extraValue: adminServiceId,
  //     });

  //     if (toggelValue?.st) {
  //       toast.success(toggelValue?.msg);

  //       setData((prevData: any) =>
  //         prevData?.map((item: any) =>
  //           item.admin_id === id
  //             ? { ...item, is_deactive: !item.is_deactive }
  //             : item,
  //         ),
  //       );
  //     } else {
  //       toast.error(toggelValue?.msg);
  //     }

  //     setIsSubmitting(false);
  //   };

  const handelTooggel = async (
    id: any, // admin_id
    isdeactive: any,
    url: any,
    key: any,
  ) => {
    setIsSubmitting(true);

    const toggelValue = await handelToggel({
      id: id, // admin_id
      url: url, // "admin_hub/SaService/"
      idKey: key, // "admin_id"
      extrakey: "service_id",
      extraValue: serviceId, // ✅ actual service_id from services list
      isdeactive: !isdeactive,
    });
    console.log("toggelValue::: ", toggelValue);

    if (toggelValue?.st) {
      toast.success(toggelValue?.msg);

      setData((prevData: any) =>
        prevData?.map((item: any) =>
          item.admin_id === id
            ? { ...item, is_deactive: !item.is_deactive }
            : item,
        ),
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
      <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-40px)] w-full !z-9999">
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
                    <span
                      key={item.admin_id}
                      onClick={() =>
                        !isSubmitting &&
                        handelTooggel(
                          item.admin_id,
                          item.is_deactive,
                          "control_panel/SaService/",
                          "admin_id",
                        )
                      }
                      className={`cursor-pointer font-medium text-font13
            ${
              item.is_deactive
                ? "text-red-500 border border-red-500 px-2 py-[1px] rounded hover:bg-red-50"
                : "text-red-500 border border-red-500 px-2 py-[1px] rounded hover:bg-red-50"
            }
            ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}
          `}
                    >
                      {item.is_deactive ? "Update" : "Update"}
                    </span>,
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

            {/* <tbody>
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
                          "control_panel/SaService/",
                          "admin_id",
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
            </tbody> */}
          </table>
        )}
      </div>
    </Model>
  );
};

export default ServiceAssignAdminModalH;
