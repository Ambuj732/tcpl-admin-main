import { handleAproveForm } from "@/apiSection/admin/AdminApi";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputText from "@/component/forminputs/FormInputText";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const AcceptRejectForm = ({
  acceptModel,
  setAcceptModel,
}: {
  acceptModel: boolean;
  setAcceptModel: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { setReload } = Globalcontext();

  const [accept, setAccept] = useState("");
  const param = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<any>({
    mode: "all",
    // resolver: yupResolver(),
  });

  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append("admin_id", `${param?.adminprofileid}`);
    formData.append("admin_status", accept);
    formData.append("reason", data.reason);

    const response = await handleAproveForm(formData, "control_panel/SaAdmin/");

    if (response?.st === true) {
      toast.error(response?.msg);
      setAcceptModel(false);
      setReload(response);
    } else {
      toast.error(response?.msg);
    }
  };

  const handleClose = () => {
    setAcceptModel(!acceptModel);
    reset();
  };
  useEffect(() => {
    if (acceptModel) {
      EscapeKey({
        Modal: acceptModel,
        onClose: () => {
          handleClose();
        },
      });
    }
  }, [acceptModel]);

  return (
    <>
      <Model
        modeltitle="Accept/Reject"
        handleClose={() => setAcceptModel(false)}
        model={acceptModel}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="p-4">
            <FormInputText
              inputLable="reason"
              inputname="reason"
              inputplaceholder="reason"
              register={register}
              errors={errors}
              mandatory={false}
            />
            <div className="flex justify-between items-center gap-x-3">
              <button
                className="button w-full"
                onClick={() => setAccept("APROVE")}
              >
                {isSubmitting && accept === "APROVE"
                  ? "Approving..."
                  : "Approve"}
              </button>
              <button
                className="button w-full"
                onClick={() => setAccept("REJECT")}
              >
                {isSubmitting && accept === "REJECT"
                  ? "Rejecting..."
                  : "Reject"}
              </button>
            </div>
          </div>
        </form>
      </Model>
    </>
  );
};

export default AcceptRejectForm;
