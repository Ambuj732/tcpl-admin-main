import {
  handleUserCreateModel,
  handleUserUpdateModel,
} from "@/apiSection/utility/UserApies";
import { Button } from "@/component/Buttons/Button";
import EscapeKey from "@/component/Buttons/EscapeKey";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputText from "@/component/forminputs/FormInputText";
import FormTextarea from "@/component/forminputs/FormTextarea";
import Model from "@/component/Model";
import { Globalcontext } from "@/global/GlobalContext";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

const userSchema = yup.object({
  first_name: yup.string().required("First Name is required"),
  last_name: yup.string().required("Last Name is required"),
  user_name: yup.string().required("User Name is required"),
  email: yup
    .string()
    .required("Email is required")
    .matches(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email address"),
  contact_number: yup
    .string()
    .required("Contact Number is required")
    .matches(/^[6-9]\d{9}$/, "Contact number must be a valid number"),
  alternate_contact_number: yup.string().notRequired(),
  notes: yup.string().notRequired(),
});

const UserModal = ({
  model,
  setModel,
  userItem,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  userItem: any;
}) => {
  const { setReload } = Globalcontext();

  const userId = Number(userItem?.id);

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  }: any = useForm({
    mode: "all",
    resolver: yupResolver(userSchema),
  });

  const handleClose = () => {
    setModel(!model);
    reset();
  };

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    if (userId > 0) {
      formData.append("admin_id", String(userId));
    }
    formData.append("first_name", String(data.first_name));
    formData.append("last_name", String(data.last_name));
    formData.append("user_name", String(data.user_name));
    formData.append("email", String(data.email));
    formData.append("contact_number", String(data.contact_number));
    formData.append(
      "alternate_contact_number",
      String(data.alternate_contact_number)
    );
    formData.append("notes", String(data.notes));

    const response =
      userId > 0
        ? await handleUserUpdateModel(
            formData,
            "web_portal/create-super-admin/"
          )
        : await handleUserCreateModel(
            formData,
            "web_portal/create-super-admin/"
          );

    if (response?.st === true) {
      toast.success(
        `${userId > 0 ? "User updated" : "User created"} successfully`
      );
      reset();
      setModel(!model);
      setReload(response);
    } else {
      toast.error(
        response?.msg ||
          `${userId > 0 ? "User updated" : "User created"} failed`
      );
    }
  };

  useEffect(() => {
    if (userId > 0) {
      setValue("first_name", userItem?.first_name);
      setValue("last_name", userItem?.last_name);
      setValue("user_name", userItem?.user_name);
      setValue("email", userItem?.email);
      setValue("contact_number", userItem?.contact_number);
      setValue("alternate_contact_number", userItem?.alternate_contact_number);
      setValue("notes", userItem?.notes);
    }
  }, [userItem, model]);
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
      <Model model={model} modeltitle={`${userId > 0 ? "Update" : "Add"} User`}>
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <FormInputText
            inputLable="First Name"
            inputname="first_name"
            inputplaceholder="enter first name"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputText
            inputLable="Last Name"
            inputname="last_name"
            inputplaceholder="enter last name"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputText
            inputLable="User Name"
            inputname="user_name"
            inputplaceholder="enter user name"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputText
            inputLable="Email"
            inputname="email"
            inputplaceholder="enter email"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputNumber
            inputLable="Contact Number"
            inputname="contact_number"
            inputplaceholder="enter contact number"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormInputNumber
            inputLable="Alternate Contact Number"
            inputname="alternate_contact_number"
            inputplaceholder="enter alternate contact number"
            register={register}
            errors={errors}
            mandatory={false}
          />{" "}
          <FormTextarea
            textAreaLable="Notes"
            textAreaname="notes"
            textAreaplaceholder="enter notes"
            register={register}
            errors={errors}
            mandatory={false}
          />{" "}
          <div className="flex justify-between items-center gap-x-3">
            <Button
              handleClear={handleClose}
              clearValue="cancel"
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </Model>
    </>
  );
};

export default UserModal;
