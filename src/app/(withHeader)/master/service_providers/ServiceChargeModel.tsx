import EscapeKey from "@/component/Buttons/EscapeKey";
import Model from "@/component/Model";
import useGetData from "@/lib/hooks/useGetData";
import React, { useEffect } from "react";

const ServiceChargeModel = ({
  model,
  setModel,
  serviceId,
}: {
  model: boolean;
  setModel: any;
  serviceId: number;
}) => {
  const { data: serviceProviderdata }: any = useGetData({
    url: "control_panel/ServiceProvider/",
    payload: {
      page_size: 1,
      page_number: 1,
      sp_id: serviceId,
      // purchase_id: searchedId,
    },
    refresh: serviceId,
  });

  const handleClose = () => {
    setModel(!model);
    // reset();
  };

  useEffect(() => {
    if (model) {
      EscapeKey({
        Modal: model,
        onClose: () => {
          handleClose();
        },
      });
    }
  }, [model]);
  return (
    <>
      <Model
        model={model}
        setModel={setModel}
        handleClose={handleClose}
        className="max-w-[700px]"
        modeltitle="Service Charges"
      >
        {serviceProviderdata?.data?.results?.length > 0 && (
          <div className="p-2 overflow-auto horizontal-scroll">
            {serviceProviderdata?.data?.results?.map(
              (user: any, index: any) => {
                return (
                  <table
                    className="w-full border-collapse border border-[--border] whitespace-nowrap "
                    key={index}
                  >
                    <thead className="bg-[--background] sticky top-0 z-[1]">
                      <tr>
                        {" "}
                        <th className="tblheader text-left border border-[--border] w-[25%]">
                          Charge Category
                        </th>
                        <th className="tblheader text-left border border-[--border] w-[25%]">
                          Charges Type
                        </th>
                        <th className="tblheader text-left border border-[--border] w-[25%]">
                          Charges Rate Type
                        </th>
                        {user.charges_data[0]?.minimum > 0 && (
                          <>
                            <th className="tblheader text-left border border-[--border] w-[25%]">
                              Minimum
                            </th>
                            <th className="tblheader text-left border border-[--border] w-[25%]">
                              Maximum
                            </th>
                          </>
                        )}
                        {/* <th className="tblheader text-left border border-[--border] w-[25%]">
                                If this{" "}
                              </th> */}
                        <th className="tblheader text-left border border-[--border] w-[25%]">
                          Rate
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {user.charges_data?.map((item: any, index: any) => (
                        <tr key={index}>
                          <td className="tblbody text-left border border-[--border]">
                            {item.charge_category === "to_us"
                              ? "To Us"
                              : "To Provide"}
                          </td>
                          <td className="tblbody text-left border border-[--border]">
                            {item.charges_type}
                          </td>
                          <td className="tblbody text-left border border-[--border]">
                            {item.rate_type === "is_flat"
                              ? "Fixed"
                              : "Percentage"}
                          </td>
                          {item.minimum > 0 && (
                            <>
                              <td className="tblbody text-left border border-[--border]">
                                {item.minimum || 0}
                              </td>
                              <td className="tblbody text-left border border-[--border]">
                                {item.maximum || 0}
                              </td>
                            </>
                          )}
                          {/* <td className="tblbody text-left border border-[--border]">
                                  {item.minimum} ~ {item.maximum}
                                  </td> */}
                          <td className="tblbody text-left border border-[--border]">
                            {item.rate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                );
              }
            )}
          </div>
        )}
      </Model>
    </>
  );
};

export default ServiceChargeModel;
