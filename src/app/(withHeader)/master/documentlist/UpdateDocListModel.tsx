import { Button } from "@/component/Buttons/Button";
import Model from "@/component/Model";
import { docList } from "@/component/validation/schema/Master";
import { Globalcontext } from "@/global/GlobalContext";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import FormInputText from "@/component/forminputs/FormInputText";
import Switchbutton from "@/component/Switchbutton";
import { handleDocListUpdateModel } from "@/apiSection/master/DocList";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import EscapeKey from "@/component/Buttons/EscapeKey";

type Inputs = yup.InferType<typeof docList>;

function UpdateDocumentModel({ model, setModel, docItem, docId }: any) {
  const { setReload } = Globalcontext();
  const [isCompulsory, setIsCompulsory] = useState(false);
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(docList),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("rdl_id", docId);
    formData.append("label_name", data.label_name);
    formData.append("document_name", data.document_name);
    formData.append("document_slug", data.document_slug.replace(/\s+/g, ""));
    formData.append("is_required", `${isCompulsory}`);
    const response = await handleDocListUpdateModel(
      formData,
      "control_panel/RequiredDocumentList/"
    );
    if (response?.st === true) {
      toast.success("Required Document List Created Successfully");
      reset();
      setModel(!model);
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg);
    } else {
      toast.error("couldn't add Required Document List");
    }
  };

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  useEffect(() => {
    setValue("label_name", docItem?.label_name);
    setValue("document_name", docItem?.document_name);
    setValue("document_slug", docItem?.document_slug);
    setIsCompulsory(docItem?.is_required);
  }, [docItem, model]);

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
    <Model modeltitle="update document" model={model} handleClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <FormInputText
            inputLable=" label name"
            inputname="label_name"
            inputplaceholder="Enter label name"
            register={register}
            errors={errors}
            mandatory={true}
          />

          <FormInputText
            inputLable="document name"
            inputname="document_name"
            inputplaceholder="Enter document name"
            register={register}
            errors={errors}
            mandatory={true}
          />
          <FormInputText
            inputLable="document slug name"
            inputname="document_slug"
            inputplaceholder="Enter document slug name"
            register={register}
            errors={errors}
            mandatory={true}
          />

          <div className="flex justify-between items-center mb-4 ">
            <p className="text-font14 font-normal text-[--text-color] text-left capitalize">
              {" "}
              is required{" "}
            </p>
            <Switchbutton
              isdeactive={!isCompulsory}
              toggelclick={() => setIsCompulsory(!isCompulsory)}
            />
          </div>
          <div className="flex justify-between items-center gap-x-3">
            <Button handleClear={() => reset()} isSubmitting={isSubmitting} />
          </div>
        </div>
      </form>
    </Model>
  );
}

export default UpdateDocumentModel;
