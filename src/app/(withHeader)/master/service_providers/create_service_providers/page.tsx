"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import React, { useState } from "react";
import AddSlabModel from "./AddSlabModel";
import useGetData from "@/lib/hooks/useGetData";
import FormInputText from "@/component/forminputs/FormInputText";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import { serviceProviderSchema } from "@/component/validation/schema/Master";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Globalcontext } from "@/global/GlobalContext";
import { handleServiceProviderAdd } from "@/apiSection/master/serviceProviderApi";
import { useRouter } from "next/navigation";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import ChargeForUs from "./ChargeForUs";
import ChargeToProvide from "./ChargeToProvide";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";

const ChargeTypeOption = [
  { value: "CR", label: "Credit (Cr)" },
  { value: "DR", label: "Debit (Dr)" },
];

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
  { value: "slabwise", label: "Slab wise" },
];

function CreateServiceProviders() {
  const [slab, setSlab] = useState(false);
  const [slabProvide, setSlabProvide] = useState(false);
  const [selectSearchValue, setSelectSearchValue]: any = useState("");
  const [rateType, setRateType] = useState("");
  const [chargeTypeValue, setChargeTypeValue] = useState("");
  const [rateTypeProvide, setRateTypeProvide] = useState("");
  const [chargeTypeValueProvide, setChargeTypeValueProvide] = useState("");
  const router = useRouter();
  const { setReload } = Globalcontext();
  const [chargeValue, setChargeValue] = useState([
    {
      charges_type: "",
      rate_type: "",
      minimum: 0,
      maximum: 0,
      rate: 0,
      isAdded: false,
    },
  ]);
  const [chargeValueProvide, setChargeValueProvide] = useState([
    {
      charges_type: "",
      rate_type: "",
      minimum: 0,
      maximum: 0,
      rate: 0,
      isAdded: false,
    },
  ]);

  const { data: servicedata }: any = useGetDataSelect({
    url: "control_panel/SaService/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: selectSearchValue.trim(),
    },
    serarchvalue: selectSearchValue,
  });

  const servicenameoption = servicedata?.data?.results?.map((item: any) => {
    return { value: item.service_id, label: item.service_name };
  });

  const { data: hsndata }: any = useGetDataSelect({
    url: "control_panel/hsnsac/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: selectSearchValue.trim(),
    },
    serarchvalue: selectSearchValue,
  });

  const hsnoption = hsndata?.data?.results?.map((item: any) => {
    return { value: item.hsnsac_id, label: item.hsnsac_code };
  });

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    getValues,
    formState: { errors, isSubmitting },
  }: any = useForm({
    mode: "all",
    resolver: yupResolver(serviceProviderSchema(false)),
  });
  const onSubmit: SubmitHandler<any> = async (data) => {
    if (!chargeTypeValue || !chargeTypeValueProvide) {
      toast.error(" charge type is required");
      return;
    }
    
    if (!rateType || !rateTypeProvide) {
      toast.error(" Charge Rate Type is required");
      return;
    }

    if (!chargeValue[0].rate || !chargeValueProvide[0].rate) {
      toast.error("please enter rate value");
      return;
    }
    if (chargeTypeValue !== chargeTypeValueProvide) {
      toast.error("charge type must be same for us and to provide");
      setChargeTypeValueProvide("");
      return;
    }

    const formData = new FormData();
    // formData.append("service_id", `${data.service_id}`);
    // formData.append("sp_name", data.sp_name);
    formData.append("label", data.label);
    formData.append("hsn_sac", `${data.hsn_sac}`);
    formData.append("to_us_charges", JSON.stringify(chargeValue));
    formData.append("to_provide_charges", JSON.stringify(chargeValueProvide));
    const response = await handleServiceProviderAdd(
      formData,
      "control_panel/ServiceProvider/"
    );

    if (response?.st === true) {
      toast.success("service provider Created Successfully");
      router.push("/master/service_providers");
      setReload(response);
    } else if (response?.st === "fail") {
      toast.error(response?.msg || "service provider already exists.");
    } else if (response?.st === false) {
      toast.error(response?.msg || "service provider already exists.");
    }
  };

  return (
    <>
      <AddSlabModel
        setModel={setSlab}
        model={slab}
        setChargeValue={setChargeValue}
        ChargeValue={chargeValue}
        chargeTypeValue={chargeTypeValue}
        setChargeTypeValue={setChargeTypeValue}
      />
      <AddSlabModel
        setModel={setSlabProvide}
        model={slabProvide}
        setChargeValue={setChargeValueProvide}
        ChargeValue={chargeValueProvide}
        chargeTypeValue={chargeTypeValue}
        setChargeTypeValue={setChargeTypeValue}
      />
      <Maincontent>
        <form onSubmit={handleSubmit(onSubmit)} className="h-full">
          <Breadcurm
            title="Add Service providers"
            mainlink="Masters / Service providers /"
            thirdlink="create service providers"
            submitbtn="Submit"
            urlbtn="Cancel"
            url="/master/service_providers"
            isSubmitting={isSubmitting}
          />
          <div className=" py-4 w-full overflow-auto h-full pb-[50px] horizontal-scroll ">
            <div className="px-4 mb-3">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
                <FormInputSelect
                  name="service_id"
                  options={servicenameoption}
                  control={control}
                  errors={errors}
                  selectLabel="Service name"
                  setSelectSearchValue={setSelectSearchValue}
                  mandatory={true}
                />

                <FormInputText
                  inputLable="service provider name"
                  inputname="sp_name"
                  inputplaceholder="enter service provider name"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />

                <FormInputText
                  inputLable="Label"
                  inputname="label"
                  register={register}
                  errors={errors}
                  mandatory={true}
                  inputplaceholder="enter label"
                />

                <FormInputSelect
                  name="hsn_sac"
                  selectLabel="hsn"
                  setSelectSearchValue={""}
                  options={hsnoption}
                  control={control}
                  errors={errors}
                  mandatory={true}
                />

                <FormInputSelect
                  name="charges_type"
                  selectLabel="charges type"
                  setSelectSearchValue={""}
                  options={ChargeTypeOption}
                  control={control}
                  errors={errors}
                  mandatory={true}
                />

                <ChargeForUs
                  rateType={rateType}
                  setRateType={setRateType}
                  chargeValue={chargeValue}
                  setChargeValue={setChargeValue}
                  chargeTypeValue={chargeTypeValue}
                  setChargeTypeValue={setChargeTypeValue}
                  slab={slab}
                  setSlab={setSlab}
                />

                <ChargeToProvide
                  rateTypeProvide={rateTypeProvide}
                  setRateTypeProvide={setRateTypeProvide}
                  chargeTypeValueProvide={chargeTypeValueProvide}
                  setChargeTypeValueProvide={setChargeTypeValueProvide}
                  chargeValueProvide={chargeValueProvide}
                  setChargeValueProvide={setChargeValueProvide}
                  slabProvide={slabProvide}
                  setSlabProvide={setSlabProvide}
                />
                {/* </div>
            </div>
            <div className="px-4 mb-3">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 items-center"> */}
                {/* <p className="text-[--text-color] text-font16 font-semibold uppercase col-span-full mb-2">
                  charge for us
                </p> */}
                {/* <FormInputSelect
                  selectLabel="charge type"
                  options={ChargeTypeOption}
                  name="charge_type"
                  setSelectSearchValue={""}
                  setValue={setValue}
                  errors={errors}
                  control={control}
                  mandatory={true}
                /> */}
                {/* <FormSelectHandel
                  label="Charge Type"
                  options={ChargeTypeOption}
                  placeholder=""
                  handleChange={(value: any) => {
                    // setChargeValue((prevUsers: any) =>
                    //   prevUsers.map((user: any) => ({
                    //     ...user,
                    //     charges_type: value.value,
                    //   }))
                    // );
                    const newRate = chargeValue?.map(
                      (charge: any, index: number) => {
                        if (index === chargeValue.length - 1) {
                          return {
                            ...charge,
                            charges_type: value.value,
                          };
                        }
                        return charge;
                      }
                    );

                    setChargeValue(newRate);
                  }}
                  errors=""
                  className=""
                  labelClass=""
                  mandatory={true}
                />
                <FormSelectHandel
                  label="Charge Rate Type"
                  options={ChargeRateTypeOption}
                  placeholder=""
                  handleChange={(value: any) => {
                    // setChargeValue((prevUsers: any) =>
                    //   prevUsers.map((user: any) => ({
                    //     ...user,
                    //     rate_type: value.value,
                    //   }))
                    // );
                    const newRate = chargeValue?.map(
                      (charge: any, index: number) => {
                        if (index === chargeValue.length - 1) {
                          return {
                            ...charge,
                            rate_type: value.value,
                          };
                        }
                        return charge;
                      }
                    );

                    setChargeValue(newRate);
                    setRateType(value.value);
                  }}
                  errors=""
                  className=""
                  labelClass=""
                  mandatory={true}
                />

                {!["is_flat", "is_percent"].includes(rateType) ? (
                  <div className="w-full mb-4 md:mb-0 mt-3">
                    <button
                      type="button"
                      className="button md:w-full lg:w-auto"
                      onClick={() => {
                        if (chargeValue[chargeValue.length - 1].isAdded) {
                          setChargeValue([
                            ...chargeValue,
                            {
                              charges_type:
                                chargeValue[chargeValue?.length - 1]
                                  .charges_type,
                              rate_type:
                                chargeValue[chargeValue?.length - 1].rate_type,
                              minimum: 0,
                              maximum: 0,
                              rate: 0,
                              isAdded: false,
                            },
                          ]);
                        }
                        setSlab(!slab);
                        // toast.error("please select charge rate type");
                      }}
                    >
                      Add Slab
                    </button>
                  </div>
                ) : (
                  <FormInputHandel
                    label="Charge rate"
                    placeholder="Enter your Text here"
                    mandatory={true}
                    handleChange={(e: any) => {
                      setChargeValue((prevUsers: any) =>
                        prevUsers.map((user: any) => ({
                          ...user,
                          rate: e.target.value,
                        }))
                      );
                    }}
                  />
                )}

                <div className="w-full col-span-full overflow-auto horizontal-scroll whitespace-nowrap mb-4">
                  {chargeValue.length > 0 &&
                    chargeValue[chargeValue?.length - 1].isAdded && (
                      <>
                        <table className="w-full border-collapse border border-[--border]">
                          <thead className="bg-[--background] sticky top-0 z-[1]">
                            <tr>
                              <th className="tblheader text-left border border-[--border] w-[25%]">
                                Minimum
                              </th>
                              <th className="tblheader text-left border border-[--border] w-[25%]">
                                Maximum
                              </th>
                              {/* <th className="tblheader text-left border border-[--border] w-[25%]">
                                If this{" "}
                              </th> *
                              <th className="tblheader text-left border border-[--border] w-[25%]">
                                Charges From
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {chargeValue.map((user: any, index: any) => (
                              <tr key={index}>
                                <td className="tblbody text-left border border-[--border]">
                                  {user.minimum}
                                </td>
                                <td className="tblbody text-left border border-[--border]">
                                  {user.maximum}
                                </td>
                                {/* <td className="tblbody text-left border border-[--border]">
                                  {user.minimum} ~ {user.maximum}
                                </td> *
                                <td className="tblbody text-left border border-[--border]">
                                  {user.rate}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </>
                    )}
                </div> */}

                {/* charge to provide */}
                {/* <p className="text-[--text-color] text-font16 font-semibold uppercase col-span-full mb-2">
                  charge to provide
                </p>
                <FormSelectHandel
                  label="Charge Type"
                  options={ChargeTypeOption}
                  placeholder=""
                  handleChange={(value: any) => {
                    // setChargeValue((prevUsers: any) =>
                    //   prevUsers.map((user: any) => ({
                    //     ...user,
                    //     charges_type: value.value,
                    //   }))
                    // );
                    const newRate = chargeValueProvide?.map(
                      (charge: any, index: number) => {
                        if (index === chargeValueProvide.length - 1) {
                          return {
                            ...charge,
                            charges_type: value.value,
                          };
                        }
                        return charge;
                      }
                    );

                    setChargeValueProvide(newRate);
                  }}
                  errors=""
                  className=""
                  labelClass=""
                  mandatory={true}
                />
                <FormSelectHandel
                  label="Charge Rate Type"
                  options={ChargeRateTypeOption}
                  placeholder=""
                  handleChange={(value: any) => {
                    const newRate = chargeValueProvide?.map(
                      (charge: any, index: number) => {
                        if (index === chargeValueProvide.length - 1) {
                          return {
                            ...charge,
                            rate_type: value.value,
                          };
                        }
                        return charge;
                      }
                    );

                    setChargeValueProvide(newRate);
                    setRateTypeProvide(value.value);
                  }}
                  errors=""
                  className=""
                  labelClass=""
                  mandatory={true}
                />

                {chargeValueProvide[chargeValueProvide?.length - 1]
                  .rate_type && (
                  <>
                    {!["is_flat", "is_percent"].includes(rateTypeProvide) ? (
                      <div className="w-full mb-4 md:mb-0 mt-3">
                        <button
                          type="button"
                          className="button md:w-full lg:w-auto"
                          onClick={() => {
                            if (
                              chargeValueProvide[chargeValueProvide.length - 1]
                                .isAdded
                            ) {
                              setChargeValueProvide([
                                ...chargeValueProvide,
                                {
                                  charges_type:
                                    chargeValueProvide[
                                      chargeValueProvide?.length - 1
                                    ].charges_type,
                                  rate_type:
                                    chargeValueProvide[
                                      chargeValueProvide?.length - 1
                                    ].rate_type,
                                  minimum: 0,
                                  maximum: 0,
                                  rate: 0,
                                  isAdded: false,
                                },
                              ]);
                            }
                            setSlabProvide(!slabProvide);
                            // toast.error("please select charge rate type");
                          }}
                        >
                          Add Slab
                        </button>
                      </div>
                    ) : (
                      <FormInputHandel
                        label="Charge rate"
                        placeholder="Enter your Text here"
                        mandatory={true}
                        handleChange={(e: any) => {
                          setChargeValueProvide((prevUsers: any) =>
                            prevUsers.map((user: any) => ({
                              ...user,
                              rate: e.target.value,
                            }))
                          );
                        }}
                      />
                    )}
                  </>
                )}

                <div className="w-full col-span-full overflow-auto horizontal-scroll whitespace-nowrap mb-4">
                  {chargeValueProvide.length > 0 &&
                    chargeValueProvide[chargeValueProvide?.length - 1]
                      .isAdded && (
                      <>
                        <table className="w-full border-collapse border border-[--border]">
                          <thead className="bg-[--background] sticky top-0 z-[1]">
                            <tr>
                              <th className="tblheader text-left border border-[--border] w-[25%]">
                                Minimum
                              </th>
                              <th className="tblheader text-left border border-[--border] w-[25%]">
                                Maximum
                              </th>
                              {/* <th className="tblheader text-left border border-[--border] w-[25%]">
                                If this{" "}
                              </th> *
                              <th className="tblheader text-left border border-[--border] w-[25%]">
                                Charges From
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {chargeValueProvide.map((user: any, index: any) => (
                              <tr key={index}>
                                <td className="tblbody text-left border border-[--border]">
                                  {user.minimum}
                                </td>
                                <td className="tblbody text-left border border-[--border]">
                                  {user.maximum}
                                </td>
                                {/* <td className="tblbody text-left border border-[--border]">
                                  {user.minimum} ~ {user.maximum}
                                </td> *
                                <td className="tblbody text-left border border-[--border]">
                                  {user.rate}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </>
                    )}
                </div> */}
              </div>
            </div>
          </div>
        </form>
      </Maincontent>
    </>
  );
}

export default CreateServiceProviders;
