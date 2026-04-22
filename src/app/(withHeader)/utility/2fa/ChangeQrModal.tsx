import { handle2faReGenerate } from "@/apiSection/utility/2faAips";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

const changeQrSchema = yup.object({
  code: yup.string().min(1, "Code is required"),
});

const ChangeQrModal = ({
  qrData,
  openModal,
  setOpenModal,
  setReloadApi,
  totpSecret,
}: {
  qrData: any;
  openModal: boolean;
  setOpenModal: (value: boolean) => void;
  setReloadApi: (value: string) => void;
  totpSecret: string;
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "all",
    resolver: yupResolver(changeQrSchema),
  });

  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append("otp", data.code);
    formData.append("totp_secret", totpSecret);

    const result = await handle2faReGenerate(
      "web_portal/auth/user-authenticate/",
      formData,
    );
    console.log("result::: ", result);
    if (result?.st === true) {
      toast.success(result?.msg);
      setOpenModal(false);
      setReloadApi(new Date().toString());
    } else {
      toast.error(result?.msg);
    }
  };

  const handleClose = () => {
    setOpenModal(false);
    reset();
  };
  useEffect(() => {
    if (openModal) {
      EscapeKey({
        Modal: openModal,
        onClose: () => {
          handleClose();
        },
      });
    }
  }, [openModal]);
  return (
    <>
      <Model
        modeltitle="Change Qr"
        model={openModal}
        handleClose={() => {
          handleClose();
        }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col items-center gap-2 justify-center w-full h-full p-4">
            <p>{qrData?.data?.totp_label}</p>
            <Image
              src={qrData?.data?.image_url}
              alt="qr code"
              width={200}
              height={200}
              className="border border-[--border]"
            />
            <p className="text-[--text-color] text-font16 capitalize">
              scan qr code and enter code
            </p>

            <FormInputNumber
              inputLable="Enter Code"
              inputname="code"
              inputplaceholder="Enter Code"
              register={register}
              errors={errors}
              mandatory={true}
            />

            <button type="submit" className="button">
              submit
            </button>
          </div>
        </form>
      </Model>
    </>
  );
};

export default ChangeQrModal;
