import Image from "next/image";
import React from "react";
import alertimg from "@/img/alertimg.jpg";
function ToogelAlertModel({
  aleertModel,
  setAlertModel,
  alertMessage,
  deactiveMsg,
}: any) {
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
                    {deactiveMsg ? deactiveMsg : "activation failed!"}{" "}
                  </h5>
                  <p className="text-[--text-color] text-center text-font14 font-normal uppercase">
                    {alertMessage}
                  </p>
                </div>
                <div className="flex justify-center items-center gap-x-3">
                  <button
                    type="button"
                    className="button !px-6"
                    onClick={() => setAlertModel(!aleertModel)}
                  >
                    cancel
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

export default ToogelAlertModel;
