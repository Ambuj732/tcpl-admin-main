"use client";
import TableSelect from "@/component/inputfield/TableSelect";
import { Breadcrumb } from "@prismane/core";
import React from "react";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { smtpSchema } from "@/component/validation/schema/settingSchema";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { handleSmtp } from "@/apiSection/setting/smtp";
import FormInputText from "@/component/forminputs/FormInputText";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputSelect from "@/component/forminputs/FormInputSelect";

type Inputs = yup.InferType<typeof smtpSchema>;

const smtpoption = [
  { value: "SSL/TLS", label: "SSL/TLS" },
  { value: "STARTTLS", label: "STARTTLS" },
];
function Smtp() {
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  }: any = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(smtpSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const response = await handleSmtp(data, "web_portal/smtp_configuration/");

    if (response?.st === true) {
      toast.success("SMTP created successfully");
      reset();
      // router.push("/admin");
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "SMTP already exists.");
    } else {
      toast.error(response?.msg || "couldn't create SMTP.");
    }
  };

  // const [state, formAction] = useFormState(handleSmtp, null);
  // const formRef: any = useRef(null);
  // const handleClear = () => {
  //   formRef.current?.reset();
  // };
  // useEffect(() => {
  //   if (state?.st === true) {
  //     toast.success(`${state?.msg}`);
  //     formRef.current?.reset();

  //     // handleClear();
  //     // setModel(!model);
  //     // setReload(state);
  //   }
  // }, [state]);
  return (
    <div className="w-full lg:w-[70%] h-full  border-s border-[--border]">
      {/* <div className=" w-full flex justify-between items-center border-b border-[--border] relative">
        <h3 className="text-font15 md:text-font18 text-[--text-color] font-semibold  py-2 px-3">
          SMTP Mail Configuration
        </h3>
        <div className="flex">
          {/* <button type="button" className="button me-3 !py-[6px] my-1">
            edit
          </button> *
          <button
            onClick={() => {
              setDrawer(!drawer);
            }}
            type="button"
            className="w-[40px] h-[40px] flex justify-center items-center bg-[--hover] lg:hidden"
          >
            <FaBarsStaggered className="text-[--bg-white] text-font18 font-semibold" />
          </button>
        </div>

        {drawer && (
          <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-start items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
            <ul className="bg-[--bg-white] h-full w-full max-w-[250px]">
              <li className="flex justify-between items-center border-b border-[--border] bg-[--slider-bg]">
                <h5 className="text-[--text-color] text-font16 font-semibold px-3">
                  Setting
                </h5>
                <button
                  type="button"
                  onClick={() => {
                    setDrawer(!drawer);
                  }}
                  className="w-[40px] h-[40px] flex justify-center items-center bg-[--hover]"
                >
                  <RiCloseCircleFill className="text-[--bg-white] text-font20 font-medium" />
                </button>
              </li>

              {range.map((item, index) => (
                <li
                  className="border-b border-[--border] hover:bg-[--slider-bg]"
                  key={index}
                >
                  <button
                    type="button"
                    className="w-full px-3 py-3 text-[--text-color] text-font14 font-medium text-left flex justify-between items-center"
                  >
                    <p>{item.tag}</p>
                    <IoMdArrowDropright className="text-[--green] text-font20 font-bold" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div> */}
      <Breadcrumb title=" SMTP Mail Configuration" />
      <div className="w-full px-4 py-4">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <FormInputText
              inputLable="SMTP Server"
              inputname="smtp_server"
              inputplaceholder="SMTP Server"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputNumber
              inputLable="port"
              inputname="port"
              inputplaceholder="Port"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputSelect
              selectLabel="Encryption Method"
              name="encryption_method"
              options={smtpoption}
              setSelectSearchValue={""}
              control={control}
              errors={errors}
              setValue={setValue}
              mandatory={true}
            />

            {/* <div className="w-full mb-4">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  SMTP Server:
                </label>
              </div>
              <input
                type="text"
                placeholder="SMTP Server"
                name="smtp_server"
                className="form-control"
              />
            </div> 
            <div className="w-full mb-4">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Port
                </label>
              </div>
              <input
                type="number"
                placeholder="Port"
                name="port"
                className="form-control"
              />
            </div>
            <div className="w-full mb-4">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Encryption Method
                </label>
              </div>
              <TableSelect
                options={smtpoption}
                name="encryption_method"
                // onChange={handleChange}
                // value={smtpoption.find((option) => option.value === status)}
              />
            </div>
                  */}
          </div>
          {/* done? ok  */}

          <div>Host Credentials</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <FormInputText
              inputLable="Username"
              inputname="sender_email"
              inputplaceholder="Username"
              register={register}
              errors={errors}
              mandatory={true}
            />
            <FormInputText
              inputLable="Password"
              inputname="password"
              inputplaceholder="Password"
              register={register}
              errors={errors}
              mandatory={true}
            />

            {/* <div className="w-full mb-4">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Username
                </label>
              </div>
              <input
                type="text"
                placeholder="Username"
                name="sender_email"
                className="form-control"
              />
            </div>
            <div className="w-full mb-4">
              <div className="w-full mb-1 text-left">
                <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                  Password
                </label>
              </div>
              <input
                type="password"
                placeholder="Password"
                name="password"
                className="form-control"
              />
            </div> */}
          </div>
          <div className="w-full mb-4 flex justify-start gap-x-4">
            <button type="submit" className="button !px-5">
              Save
            </button>
            {/* <button type="button" className="button !px-5">
              Sand test Email
            </button> */}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Smtp;
