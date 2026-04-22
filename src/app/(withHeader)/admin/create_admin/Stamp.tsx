import FormInputText from "@/component/forminputs/FormInputText";
import React, { useState } from "react";
import UploadModel from "./UploadModel";
import { Globalcontext } from "@/global/GlobalContext";

const Stamp = ({
  errors,
  register,
  setValue,
  stamp_id,
}: {
  errors: any;
  register: any;
  setValue: any;
  stamp_id: any;
}) => {
  const [stampModel, setStampModel] = useState(false);
  const { docType, setDocType } = Globalcontext();

  return (
    <>
      {" "}
      {stamp_id && stampModel && docType.type === "stamp" && (
        <UploadModel
          setModel={setStampModel}
          model={stampModel}
          setValue={setValue}
          accept=".pdf"
          setValueKey="stamp_id"
        />
      )}
      <div className="grid grid-cols-12 gap-x-4">
        <div className="col-span-full mb-2">
          <h1 className="text-[--text-color] text-font20 font-semibold capitalize">
            document Details
          </h1>
        </div>
        {/* ======================= do not remove this comment =================== */}
        {/* <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
          <FormInputText
            inputLable="stamp name"
            inputname="stamp_id"
            inputplaceholder="enter stamp name"
            register={register}
            errors={errors}
            mandatory={true}
          />
        </div>
        <div className="mb-4 md:mb-0">
          <div
            className="w-full mb-1 text-left hidden md:block"
            style={{ visibility: "hidden" }}
          >
            cdscfdsff
          </div>
          <button
            type="button"
            className="button"
            onClick={() => {
              setStampModel(!stampModel);
              setDocType({ name: `${stamp_id}`, type: "stamp" });
            }}
          >
            Upload
          </button>
        </div> */}
      </div>
    </>
  );
};

export default Stamp;
