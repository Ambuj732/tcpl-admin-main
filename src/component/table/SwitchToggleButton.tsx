import React from "react";
import toast from "react-hot-toast";
import Switchbutton from "../Switchbutton";
import { handelToggel } from "../aipcalls/Submit";

const SwitchToggleButton = ({
  id,
  url,
  isdeactive,
  setData,
  is_off = false,
  setToggleAlertModel,
  setToggleAlertMessage,
  idKey,
  adminId,
  isDisabled,
}: {
  id: number;
  url: string;
  isdeactive: boolean;
  is_off?: boolean;
  setData: React.Dispatch<React.SetStateAction<any[]>>;
  setToggleAlertModel: React.Dispatch<React.SetStateAction<boolean>>;
  setToggleAlertMessage: React.Dispatch<React.SetStateAction<string>>;
  idKey: string;
  adminId?: string;
  isDisabled?: boolean;
}) => {
  // console.log("isDisabled::: ", isDisabled);
  const handelTooggel = async () => {
    const toggleValue = await handelToggel({
      id: id,
      isdeactive: !isdeactive,
      adminId: adminId,
      url: url,
      idKey: idKey,
    });
    if (toggleValue) {
      if (toggleValue?.st === true) {
        toast.success(toggleValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) => {
            return item[idKey] === id
              ? {
                  ...item,
                  is_deactive: !item.is_deactive,
                  is_user_service_provider: !item.is_user_service_provider,
                }
              : item;
          });
          return updatedResults;
        });

        // setData((prevData: any) => {
        //   const updatedResults = prevData?.data?.results?.map((item: any) =>
        //    item[idKey] === id
        //       ? { ...item, is_deactive: !item.is_deactive }
        //       : item
        //   );

        //   return {
        //     ...prevData,
        //     data: {
        //       ...prevData.data,
        //       results: updatedResults,
        //     },
        //   };
        // });
      } else if (toggleValue?.st === "fail") {
        setToggleAlertModel(true);
        setToggleAlertMessage(toggleValue?.msg);
      } else {
        toast.error(toggleValue?.msg);
      }
    }
  };

  return (
    <>
      <div
        className={`flex justify-center items-center ${
          is_off || isDisabled ? "cursor-not-allowed" : ""
        }`}
      >
        <Switchbutton
          isdeactive={isdeactive}
          disabled={isDisabled}
          toggelclick={is_off || isDisabled ? () => {} : () => handelTooggel()}
        />
      </div>
    </>
  );
};

export default SwitchToggleButton;
