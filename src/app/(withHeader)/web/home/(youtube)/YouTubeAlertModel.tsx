import Image from "next/image";
import React, { useState } from "react";
import alertimg from "@/img/alertimg.jpg";
import toast from "react-hot-toast";
import { handelToggel } from "@/component/aipcalls/Submit";
import { Globalcontext } from "@/global/GlobalContext";

function YouTubeAlertModel({
  aleertModel,
  setAlertModel,
  id,
  isdeactive,
  setData,
}: any) {
  const [alertMessage, setAlertMessage] = useState("");
  const { setReload } = Globalcontext();

  const handleSubmitToggel = async () => {
    const toggelValue = await handelToggel({
      id: id,
      isdeactive: !isdeactive,
      url: "web_portal/youtubevideo/",
      idKey: "youtubevideo_id",
    });
    if (toggelValue) {
      if (toggelValue?.st === true) {
        toast.success(toggelValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) =>
            item.youtubevideo_id === id
              ? { ...item, is_deactive: !item.is_deactive }
              : item
          );
          return updatedResults;
          // return {
          //   ...prevData,
          //   data: {
          //     ...prevData.data,
          //     results: updatedResults,
          //   },
          // };
        });
        setAlertModel(!aleertModel);
        setReload(toggelValue);
      }
    }
  };
  return (
    <>
      {aleertModel && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative p-4 w-full max-w-[540px] max-h-full">
            <div className="relative bg-[--bg-white] rounded-md shadow ">
              <div className="p-6">
                <div className="w-full mx-auto text-center mb-4">
                  <Image
                    src={alertimg}
                    width={0}
                    height={0}
                    alt=""
                    className="text-center max-w-[300px] mx-auto w-full"
                  />
                  <h5 className="text-[--text-color] text-font18 font-semibold mb-2 uppercase ">
                    Change Active Video?
                  </h5>
                  <p className="text-[--text-color] text-center text-font14 font-normal">
                    To activate this new video,Currently active one will be
                    deactivated. Would you like to proceed?
                  </p>
                </div>
                <div className="flex justify-center items-center gap-x-3">
                  <button
                    type="button"
                    className="button !px-6"
                    onClick={handleSubmitToggel}
                  >
                    yes
                  </button>
                  <button
                    type="button"
                    className="button !px-6"
                    onClick={() => setAlertModel(!aleertModel)}
                  >
                    no
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default YouTubeAlertModel;
