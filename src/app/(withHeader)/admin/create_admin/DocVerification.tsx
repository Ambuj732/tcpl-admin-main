import { handleVerification } from "@/apiSection/admin/AdminApi";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputText from "@/component/forminputs/FormInputText";
import { Globalcontext } from "@/global/GlobalContext";
import Image from "next/image";
import React, { useState } from "react";
import btnloader from "@/img/tcplBtnLoader.gif";

import toast from "react-hot-toast";

const DocVerification = ({
  register,
  errors,
  control,
  getValues,
}: {
  register: any;
  errors: any;
  control: any;
  getValues: any;
}) => {
  const [loading, setLoading] = useState(false);
  const { isPanVerifed, setIsPanVerifed } = Globalcontext();

  const onSubmit = async (data: any) => {
    const username = getValues("name");
    const pannumber = getValues("pan");

    if (!username) {
      toast.error("name is required.");
      return false;
    }

    if (!pannumber) {
      toast.error("PAN number is required.");
      return false;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("pan", pannumber);
    formData.append("name", username);

    const res: any = await handleVerification(
      formData,
      "control_panel/verify-pan/"
    );
    if (res.st === true) {
      setIsPanVerifed(res);
    }

    if (res.data?.is_pan_verify) {
      setIsPanVerifed(res);
      setLoading(false);
      toast.success("panCard verified successfully");
    } else {
      setIsPanVerifed({});
      setLoading(false);
      toast.error(res?.msg || "panCard number doesn't exist");
    }
  };
  return (
    <>
      {/* <h1 className="text-[--text-color] text-font20 font-semibold capitalize mb-2">
        Document Verification
      </h1> */}
      <div className="grid md:grid-cols-[1fr_1fr_250px]  lg:grid-cols-3 gap-x-4">
        <FormInputNumber
          inputLable="aadhar Number"
          inputname="aadhar_number"
          inputplaceholder="enter aadhar number"
          register={register}
          errors={errors}
          mandatory={false}
        />
        <FormInputText
          inputLable="pan Number"
          inputname="pan"
          inputplaceholder="enter pan number"
          register={register}
          errors={errors}
          mandatory={false}
          disabled={isPanVerifed?.data?.is_pan_verify}
        />
        {/* // !!==================== do not remove this code ================================ */}
        {/* {!isPanVerifed?.data?.is_pan_verify && (
          <div className="mb-4 md:mb-0">
            <div
              className="w-full mb-1 text-left hidden md:block"
              style={{ visibility: "hidden" }}
            >
              pan verify
            </div>
            <button
              type="button"
              className="button"
              disabled={loading}
              onClick={onSubmit}
            >
              {loading ? (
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
                <>pan verify</>
              )}
            </button>
          </div>
        )} */}
      </div>
    </>
  );
};

export default DocVerification;
