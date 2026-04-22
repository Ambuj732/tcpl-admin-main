import React, { useEffect } from "react";
import { useForm, SubmitHandler, useWatch } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { adminServiceSchema } from "@/component/validation/schema/AdminSchema";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import { Button } from "@/component/Buttons/Button";
import useGetData from "@/lib/hooks/useGetData";
import FocusTrap from "focus-trap-react";
import { IoMdClose } from "react-icons/io";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";

type Inputs = yup.InferType<typeof adminServiceSchema>;

const ServiceChargeForm = ({
  setModel,
  model,
}: {
  setModel: any;
  model: boolean;
}) => {
  const { data: serviceData }: any = useGetDataSelect({
    url: "control_panel/SaService/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: "",
    },
  });
  const serviceOption = serviceData?.data?.results?.map((item: any) => {
    return { label: item.service_name, value: item.service_id };
  });

  const { data: serviceProviderData }: any = useGetDataSelect({
    url: "control_panel/ServiceProvider/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: "",
    },
  });
  const serviceProviderOption = serviceProviderData?.data?.results?.map(
    (item: any) => {
      return { label: item.sp_name, value: item.sp_id };
    }
  );

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(adminServiceSchema),
  });

  const [sp_id] = useWatch({ control, name: ["sp_id"] });

  const { data: spTableData }: any = useGetData({
    url: "control_panel/ServiceProvider/",
    payload: {
      page_size: 1,
      page_number: 1,
      search: "",
      sp_id: sp_id || 0,
    },
    refresh: sp_id,
  });

  useEffect(() => {
    if (spTableData?.data?.results?.length > 0) {
      spTableData.data.results.forEach((user: any) => {
        user.charges_data.forEach((item: any, index: number) => {
          setValue(`charges_data.${index}.minimum`, item.minimum);
          setValue(`charges_data.${index}.maximum`, item.maximum);
          setValue(`charges_data.${index}.rate`, item.rate);
        });
      });
    }
  }, [spTableData, setValue]);

  const onSubmit: SubmitHandler<Inputs> = async (data: any) => {
  };

  const handleClose = () => {
    setModel(!model);
  };

  return (
    <>
      {model && (
        <form
          className="w-full px-3 py-5 border-b border-[--border]"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700">
            <FocusTrap active={model}>
              <div className="relative p-4 w-full max-w-[900px] max-h-full">
                <div className="relative bg-[--bg-white] rounded-md shadow ">
                  <div className="flex items-center justify-between p-4 border-b rounded-t bg-[--background] border-[--border] ">
                    <h3 className="text-font16 font-semibold text-[--text-color] uppercase">
                      Service & Charge
                    </h3>
                    <button
                      type="button"
                      className=" bg-[--green] text-[--bg-white] rounded-full text-sm w-6 h-6 ms-auto inline-flex justify-center items-center"
                      data-modal-hide="default-modal"
                      onClick={handleClose}
                    >
                      <IoMdClose />
                    </button>
                  </div>

                  <div className="grid grid-cols-full md:grid-cols-2 lg:grid-cols-4 gap-x-4 px-5">
                    {" "}
                    <FormInputSelect
                      name="service_id"
                      options={serviceOption}
                      selectLabel="Service Name"
                      setSelectSearchValue={""}
                      control={control}
                      errors={errors}
                      mandatory={true}
                    />{" "}
                    <FormInputSelect
                      name="sp_id"
                      options={serviceProviderOption}
                      selectLabel="Service provider"
                      setSelectSearchValue={""}
                      control={control}
                      errors={errors}
                      mandatory={true}
                    />
                  </div>

                  {spTableData?.data?.results?.length > 0 && (
                    <div className="px-5">
                      <table className="w-full border-collapse border border-[--border] px-5">
                        <thead className="bg-[--background] sticky top-0 z-[1]">
                          <tr>
                            <th className="tblheader text-left border border-[--border] w-[25%]">
                              Minimum
                            </th>
                            <th className="tblheader text-left border border-[--border] w-[25%]">
                              Maximum
                            </th>
                            <th className="tblheader text-left border border-[--border] w-[25%]">
                              Charges From
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {spTableData?.data?.results?.map((user: any) =>
                            user?.charges_data.map((item: any, index: any) => (
                              <tr key={index}>
                                <td className="tblbody text-left border border-[--border]">
                                  {item.minimum}
                                </td>
                                <td className="tblbody text-left border border-[--border]">
                                  {item.maximum}
                                </td>
                                <td className="tblbody text-left border border-[--border]">
                                  <FormInputNumber
                                    inputLable=""
                                    inputname={`charges_data.${index}.rate`}
                                    inputplaceholder="enter the rate charge"
                                    register={register}
                                    errors={errors}
                                    mandatory={true}
                                  />
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <div className="p-5 flex justify-center items-center gap-4">
                    <button
                      type="button"
                      className="button w-full"
                      onClick={handleClose}
                    >
                      cancel
                    </button>
                    <button type="submit" className="button w-full">
                      submit
                    </button>
                  </div>
                </div>
              </div>
            </FocusTrap>
          </div>
        </form>
      )}
    </>
  );
};

export default ServiceChargeForm;
