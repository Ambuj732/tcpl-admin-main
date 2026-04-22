import { handleVerification } from "@/apiSection/admin/AdminApi";
import FormInputNumber from "@/component/forminputs/FormInputNumber";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import { Globalcontext } from "@/global/GlobalContext";
import btnloader from "@/img/tcplBtnLoader.gif";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import Image from "next/image";
import React, { useState } from "react";
import { useWatch } from "react-hook-form";
import toast from "react-hot-toast";

const GST_type = [
  { label: "Composition", value: "Composition" },
  { label: "Regular", value: "Regular" },
  { label: "Unregister", value: "Unregister" },
  { label: "SEZ", value: "SEZ" },
  { label: "Exports", value: "Exports" },
  { label: "Ecommerce", value: "Ecommerce" },
];

const GSTInfo = ({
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
  const { isGSTVerifed, setIsGSTVerifed } = Globalcontext();
  const [tableStateSearch, setTableStateSearch] = useState("");
  const [tableCitySearch, setTableCitySearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [state]: any = useWatch({ control, name: ["state"] });
  const { data: stateData }: any = useGetDataSelect({
    url: "control_panel/states/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: tableStateSearch.trim(),
      // purchase_id: searchedId,
    },
    serarchvalue: tableStateSearch,
  });
  const StateOption = stateData?.data?.map((item: any) => {
    return { label: item.state_name, value: item.state_id };
  });

  const { data: cityData }: any = useGetDataSelect({
    url: "control_panel/city/",
    payload: {
      page_size: 10,
      page_number: 1,
      search: tableCitySearch.trim(),
      state_id: state || 0,
      // purchase_id: searchedId,
    },
    refresh: state,
    serarchvalue: tableCitySearch,
  });

  const cityOption = cityData?.data?.results?.map((item: any) => {
    return { label: item.city_name, value: item.city_id };
  });

  const onSubmit = async (data: any) => {
    const gst_number = getValues("gst_number");

    if (!gst_number) {
      toast.error("gst number  is required.");
      return false;
    }

    const formData = new FormData();
    formData.append("GSTIN", gst_number);
    setLoading(true);

    const res: any = await handleVerification(
      formData,
      "control_panel/verify-gst/"
    );
    if (res.data?.is_gst_verify) {
      setIsGSTVerifed(res);
      setLoading(false);
      toast.success("GST verified successfully");
    } else {
      setIsGSTVerifed({});
      setLoading(false);
      toast.error("GSTIN Doesn't Exist");
    }
  };
  return (
    <>
      <h1 className="text-[--text-color] text-font20 font-semibold capitalize mb-2">
        Company/GST Information
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
        <FormInputText
          inputLable="GST Number"
          inputname="gst_number"
          inputplaceholder="enter gst number"
          register={register}
          errors={errors}
          mandatory={false}
        />
        {/*// !!==================== do not remove this code ================================         */}
        {/* <div className="mb-4 md:mb-0">
          <div
            className="w-full mb-1 text-left hidden md:block"
            style={{ visibility: "hidden" }}
          >
            cdscfdsff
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
              <>gst verify</>
            )}
          </button>

        </div> */}
        {/*// !!==================== do not remove this code ================================         */}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
        <div className="md:col-span-2">
          <FormInputText
            inputLable="Company Name"
            inputname="company_name"
            inputplaceholder="enter company name"
            register={register}
            errors={errors}
            mandatory={true}
          />
        </div>
        {/*// !!==================== do not remove this code ================================         */}
        {/* <FormInputSelect
          selectLabel="GST type"
          name="gst_type"
          options={GST_type}
          setSelectSearchValue=""
          errors={errors}
          control={control}
          mandatory={true}
        /> */}
        {/*// !!==================== do not remove this code ================================         */}

        <FormInputText
          inputLable="Address"
          inputname="address"
          inputplaceholder="enter address"
          register={register}
          errors={errors}
          mandatory={true}
        />
        <FormInputSelect
          selectLabel="State"
          name="state"
          setSelectSearchValue={setTableStateSearch}
          options={StateOption}
          errors={errors}
          control={control}
          mandatory={true}
        />

        <FormInputSelect
          selectLabel="City"
          name="city"
          options={cityOption}
          setSelectSearchValue={setTableCitySearch}
          errors={errors}
          control={control}
          mandatory={true}
        />

        <FormInputNumber
          inputLable="Pin code"
          inputname="pincode"
          inputplaceholder="enter pin code"
          register={register}
          errors={errors}
          mandatory={true}
        />
      </div>
    </>
  );
};

export default GSTInfo;
