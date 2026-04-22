"use client";
import {
  handleExportApi,
  handleServiceProviderUpdate,
} from "@/apiSection/master/serviceProviderApi";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import { serviceProviderSchema } from "@/component/validation/schema/Master";
import { Globalcontext } from "@/global/GlobalContext";
import useGetData from "@/lib/hooks/useGetData";
import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Papa from "papaparse";
import ImportServiceProviderModal from "../ImportServiceProviderModal";
import AddSlabModel from "./AddSlabModel";
import ChargeForUs from "./ChargeForUs";
import ChargeToProvide from "./ChargeToProvide";

const ChargeTypeOption = [
  { value: "CR", label: "Credit (Cr)" },
  { value: "DR", label: "Debit (Dr)" },
];

function UpdateServiceProviders() {
  const [slab, setSlab] = useState(false);
  const [slabProvide, setSlabProvide] = useState(false);
  const [rateType, setRateType] = useState("");
  const [chargeTypeValue, setChargeTypeValue] = useState("");
  const [rateTypeProvide, setRateTypeProvide] = useState("");
  const [isGloabel, setIsGloabel] = useState(false);
  const [subService, setSubService] = useState(false);
  const [chargeTypeValueProvide, setChargeTypeValueProvide] = useState("");
  const [selectSearchValue, setSelectSearchValue]: any = useState("");
  const [importModal, setImportModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isDemoExporting, setIsDemoExporting] = useState(false);
  const isImportingRef = useRef(false);

  const [chargeValue, setChargeValue] = useState([
    {
      rate_type: "",
      minimum: "0",
      maximum: "0",
      rate: 0,
      isAdded: false,
    },
  ]);
  const [chargeValueProvide, setChargeValueProvide] = useState([
    {
      rate_type: "",
      minimum: 0,
      maximum: 0,
      rate: 0,
      isAdded: false,
    },
  ]);

  const isSubService = localStorage.getItem("subService");
  const identifierId = localStorage.getItem("identifierId");

  const params = useParams();
  const { data: updateServiceProviderData }: any = useGetData({
    url: isSubService
      ? "control_panel/sub/ServiceProvider/"
      : "control_panel/ServiceProvider/",
    payload: {
      page_size: 1,
      page_number: 1,
      sp_id: params.serviceProviderId,
      identifier_id: identifierId,
    },
    serarchvalue: selectSearchValue,
  });

  const router = useRouter();
  const { setReload } = Globalcontext();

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
    return {
      value: item.hsnsac_id,
      label: `${item.hsnsac_code} (${item.tax_rate}%)`,
    };
  });

  const {
    setValue,
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  }: any = useForm({
    mode: "all",
    resolver: yupResolver(
      serviceProviderSchema(isSubService as unknown as boolean),
    ),
  });

  const charges_type = watch("charges_type");

  /* -------------------- IMPORT CSV -------------------- */
  const handleImportSubmit: SubmitHandler<FieldValues> = async (data) => {
    const file = data.file?.[0];

    if (!file) {
      toast.error("Please select a file");
      return;
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
      toast.error("Only CSV files are supported");
      return;
    }

    isImportingRef.current = true;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results: any) => {
        try {
          const row = results.data?.[0];

          if (!row) {
            toast.error("CSV file is empty");
            return;
          }

          /* ---------- BASIC FORM FIELDS ---------- */
          setValue("label", row.label);
          setValue("tds_rate", row.tds_rate);
          setValue("charges_type", row.charges_type);

          /* ---------- HSN FIX ---------- */
          const matchedHsn = hsndata?.data?.results?.find(
            (item: any) => item.hsnsac_code == row.hsn_sac,
          );

          if (matchedHsn) {
            setValue("hsn_sac", matchedHsn.hsnsac_id);
          }
          /* ---------- PARSE JSON CHARGES ---------- */
          const toUsCharges = row.to_us_charges
            ? JSON.parse(row.to_us_charges).map((c: any) => ({
                rate_type: c.rate_type,
                minimum: c.minimum ?? "0",
                maximum: c.maximum ?? "0",
                rate: Number(c.rate),
                charges_type: row.charges_type,
                is_slab: false,
                isAdded: true,
              }))
            : [];

          const toProvideCharges = row.to_provide_charges
            ? JSON.parse(row.to_provide_charges).map((c: any) => ({
                rate_type: c.rate_type,
                minimum: c.minimum ?? "0",
                maximum: c.maximum ?? "0",
                rate: Number(c.rate),
                charges_type: row.charges_type,
                is_slab: false,
                isAdded: true,
              }))
            : [];

          if (toUsCharges.length) {
            setChargeValue(toUsCharges);
            setRateType(toUsCharges[0].rate_type);
            setChargeTypeValue(row.charges_type);
          }

          if (toProvideCharges.length) {
            setChargeValueProvide(toProvideCharges);
            setRateTypeProvide(toProvideCharges[0].rate_type);
            setChargeTypeValueProvide(row.charges_type);
          }

          toast.success("CSV imported successfully");
          setImportModal(false);
        } catch (err) {
          console.error(err);
          toast.error("Invalid CSV format");
        } finally {
          isImportingRef.current = false;
        }
      },
      error: () => {
        toast.error("Failed to parse CSV");
        isImportingRef.current = false;
      },
    });
  };

  /* -------------------- EXPORT CSV -------------------- */
  const handleExport = () => {
    const apiData = updateServiceProviderData?.data?.results?.[0];

    if (!apiData) {
      toast.error("No data available to export");
      return;
    }

    // Separate charges
    const toUsCharges =
      apiData.charges_data
        ?.filter((c: any) => c.charge_category === "to_us")
        .map((c: any) => ({
          minimum: Number(c.minimum),
          maximum: Number(c.maximum),
          rate_type: c.rate_type,
          rate: Number(c.rate),
        })) || [];

    const toProvideCharges =
      apiData.charges_data
        ?.filter((c: any) => c.charge_category === "to_provide")
        .map((c: any) => ({
          minimum: Number(c.minimum),
          maximum: Number(c.maximum),
          rate_type: c.rate_type,
          rate: Number(c.rate),
        })) || [];

    const headers = [
      // "sp_id",
      // "identifire_id",
      "Service name",
      "provider_name",
      "label",
      "hsn_sac",
      "tds_rate",
      "charges_type",
      "to_us_charges",
      "to_provide_charges",
    ];

    const row = [
      // apiData.sp_id,
      // apiData.identifier_id || "",
      apiData.service_name,
      apiData.sp_name,
      apiData.label,
      apiData.hsn_sac_code,
      apiData.tds_rate,
      apiData.charge_type,
      JSON.stringify(toUsCharges),
      JSON.stringify(toProvideCharges),
    ];

    const csvContent = [
      headers.join(","),
      row
        .map((cell) => {
          const value = String(cell);
          return value.includes(",") || value.includes('"')
            ? `"${value.replace(/"/g, '""')}"`
            : value;
        })
        .join(","),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${apiData.sp_name}_service_provider.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    toast.success("Export successful");
  };

  /* -------------------- DEMO EXPORT CSV -------------------- */
  // const handleDemoExport = () => {
  //   setIsDemoExporting(true);

  //   const headers = [
  //     "Index",
  //     "Charge_Category",
  //     "Charges_Type",
  //     "Rate_Type",
  //     "Minimum",
  //     "Maximum",
  //     "Rate",
  //     "Is_Slab",
  //   ];

  //   const rows = [
  //     ["1", "to_us", "DR", "Fixed", "0.00", "0.00", "10.00", "FALSE"],
  //     ["2", "to_provide", "DR", "Fixed", "0.00", "0.00", "10.00", "FALSE"],
  //   ];

  //   const csvContent = [
  //     headers.join(","),
  //     ...rows.map((row) => row.join(",")),
  //   ].join("\n");

  //   const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  //   const link = document.createElement("a");
  //   const url = URL.createObjectURL(blob);

  //   const timestamp = new Date().toISOString().slice(0, 10);
  //   const fileName = `demo_service_provider_charges_${timestamp}.csv`;

  //   link.setAttribute("href", url);
  //   link.setAttribute("download", fileName);
  //   link.style.visibility = "hidden";
  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);

  //   URL.revokeObjectURL(url);

  //   setIsDemoExporting(false);
  //   toast.success("Demo template downloaded successfully");
  // };

  /* -------------------- SUBMIT -------------------- */
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if ((!rateType || !rateTypeProvide) && !isGloabel) {
      toast.error("Charge Rate Type is required");
      return;
    }

    const formData = new FormData();
    formData.append("sp_id", `${params.serviceProviderId}`);
    formData.append("charges_type", data.charges_type);
    formData.append("tds_rate", data.tds_rate);
    formData.append("hsn_sac", data.hsn_sac);
    formData.append("tds_type", data.tds_type);
    formData.append("identifier_id", data.identifier_id || "");

    if (!isSubService) {
      formData.append("label", data.label);
    }

    if (!isGloabel || isSubService) {
      formData.append("to_us_charges", JSON.stringify(chargeValue));
      formData.append("to_provide_charges", JSON.stringify(chargeValueProvide));
    }

    const response = await handleServiceProviderUpdate(
      formData,
      "control_panel/ServiceProvider/",
    );

    if (response?.st) {
      toast.success("Service Provider updated successfully");
      localStorage.removeItem("subService");
      localStorage.removeItem("identifierId");
      setReload(response);
      router.back();
    } else {
      toast.error(response?.msg || "Update failed");
    }
  };

  /* -------------------- SET DATA -------------------- */
  useEffect(() => {
    const data = updateServiceProviderData?.data?.results?.[0];
    if (!data) return;

    setValue("label", data.label);
    setValue("hsn_sac", data.hsn_sac);
    setValue("tds_rate", data.tds_rate);
    setValue("tds_type", data.tds_type);
    setValue("charges_type", data.charge_type);
    setValue("identifier_id", data.identifier_id);

    if (data.is_global && data.is_table_config) {
      setIsGloabel(true);
    }

    if (data?.sub_service_provider?.length > 0) {
      setSubService(true);
    }

    // Convert charges_data to component state format
    if (data.charges_data && data.charges_data.length > 0) {
      const toUsCharges = data.charges_data
        .filter((charge: any) => charge.charge_category === "to_us")
        .map((charge: any) => ({
          rate_type: charge.rate_type,
          minimum: charge.minimum,
          maximum: charge.maximum,
          rate: parseFloat(charge.rate),
          charges_type: charge.charges_type,
          is_slab: charge.is_slab,
          isAdded: true,
        }));

      const toProvideCharges = data.charges_data
        .filter((charge: any) => charge.charge_category === "to_provide")
        .map((charge: any) => ({
          rate_type: charge.rate_type,
          minimum: parseFloat(charge.minimum),
          maximum: parseFloat(charge.maximum),
          rate: parseFloat(charge.rate),
          charges_type: charge.charges_type,
          is_slab: charge.is_slab,
          isAdded: true,
        }));

      if (toUsCharges.length > 0) {
        setChargeValue(toUsCharges);
        setRateType(toUsCharges[0].rate_type);
        setChargeTypeValue(toUsCharges[0].charges_type);
      }

      if (toProvideCharges.length > 0) {
        setChargeValueProvide(toProvideCharges);
        setRateTypeProvide(toProvideCharges[0].rate_type);
        setChargeTypeValueProvide(toProvideCharges[0].charges_type);
      }
    }
  }, [updateServiceProviderData, setValue]);

  const showImportExport = !(
    isSubService ||
    updateServiceProviderData?.data?.results[0]?.sub_service_provider !== null
  );

  return (
    <>
      {importModal && (
        <ImportServiceProviderModal
          modal={importModal}
          setModal={setImportModal}
          handelSubmit={handleImportSubmit} // 👈 PapaParse logic
        />
      )}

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
        chargeTypeValue={chargeTypeValueProvide}
        setChargeTypeValue={setChargeTypeValueProvide}
      />

      <Maincontent>
        <form onSubmit={handleSubmit(onSubmit)} className="h-full">
          <Breadcurm
            title="Update Service Providers"
            mainlink="Masters / Service providers /"
            thirdlink="Update service provider"
            submitbtn="Submit"
            importbtn={showImportExport ? "Import" : ""}
            exportbtn={showImportExport ? "Export" : ""}
            // demoexportbtn={showImportExport ? "Demo Export" : ""}
            handleImportClick={() => setImportModal(true)}
            handleExportClick={handleExport}
            // handleDemoExportClick={handleDemoExport}
            updatebtn="Cancel"
            isSubmitting={isSubmitting}
            isExporting={isExporting}
            isDemoExporting={isDemoExporting}
            handleUpdateClick={() => {
              localStorage.removeItem("subService");
              localStorage.removeItem("identifierId");
              router.back();
            }}
          />

          <div className="py-4 w-full overflow-auto h-full pb-[50px] horizontal-scroll">
            <div className="px-4 mb-3">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
                <div className="w-full mb-4">
                  <div className="w-full mb-1 text-left">
                    <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                      Service name
                    </label>
                  </div>
                  <div className="form-control">
                    {updateServiceProviderData?.data?.results[0]?.service_name}
                  </div>
                </div>
                <div className="w-full mb-4">
                  <div className="w-full mb-1 text-left">
                    <label className="text-font14 font-normal text-[--text-color] text-left capitalize">
                      Service provider name
                    </label>
                  </div>
                  <div className="form-control">
                    {updateServiceProviderData?.data?.results[0]?.sp_name}
                  </div>
                </div>
                {!isSubService && (
                  <>
                    <FormInputText
                      inputLable="Label"
                      inputname="label"
                      register={register}
                      errors={errors}
                      mandatory={true}
                      inputplaceholder="Enter label"
                    />
                    <FormInputSelect
                      name="hsn_sac"
                      selectLabel="HSN"
                      setSelectSearchValue={setSelectSearchValue}
                      options={hsnoption}
                      control={control}
                      errors={errors}
                      mandatory={true}
                    />
                    <FormInputText
                      inputLable="TDS Rate"
                      inputname="tds_rate"
                      register={register}
                      errors={errors}
                      mandatory={true}
                      inputplaceholder="Enter TDS rate"
                    />
                  </>
                )}
                {!subService && (
                  <FormInputSelect
                    name="charges_type"
                    selectLabel="Charge Type"
                    setSelectSearchValue={""}
                    options={ChargeTypeOption}
                    control={control}
                    errors={errors}
                    mandatory={true}
                  />
                )}

                {!subService &&
                  updateServiceProviderData &&
                  (!updateServiceProviderData?.data?.results[0]?.is_global ||
                    !updateServiceProviderData?.data?.results[0]
                      ?.is_table_config) && (
                    <>
                      <ChargeForUs
                        slab={slab}
                        setSlab={setSlab}
                        rateType={rateType}
                        setRateType={setRateType}
                        chargeValue={chargeValue}
                        setChargeValue={setChargeValue}
                        updateServiceProviderData={updateServiceProviderData}
                        watch={watch}
                      />
                      <ChargeToProvide
                        slabProvide={slabProvide}
                        setSlabProvide={setSlabProvide}
                        rateTypeProvide={rateTypeProvide}
                        setRateTypeProvide={setRateTypeProvide}
                        chargeValueProvide={chargeValueProvide}
                        setChargeValueProvide={setChargeValueProvide}
                        updateServiceProviderData={updateServiceProviderData}
                        watch={watch}
                      />
                    </>
                  )}
              </div>
            </div>
          </div>
        </form>
      </Maincontent>
    </>
  );
}

export default UpdateServiceProviders;

// "use client";
// import {
//   handleExportApi,
//   handleServiceProviderUpdate,
// } from "@/apiSection/master/serviceProviderApi";
// import Maincontent from "@/app/maincontent";
// import Breadcurm from "@/component/Breadcurm";
// import FormInputSelect from "@/component/forminputs/FormInputSelect";
// import FormInputText from "@/component/forminputs/FormInputText";
// import { serviceProviderSchema } from "@/component/validation/schema/Master";
// import { Globalcontext } from "@/global/GlobalContext";
// import useGetData from "@/lib/hooks/useGetData";
// import useGetDataSelect from "@/lib/hooks/useGetDataSelect";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { useParams, useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
// import toast from "react-hot-toast";
// import ImportServiceProviderModal from "../ImportServiceProviderModal";
// import AddSlabModel from "./AddSlabModel";
// import ChargeForUs from "./ChargeForUs";
// import ChargeToProvide from "./ChargeToProvide";

// const ChargeTypeOption = [
//   { value: "CR", label: "Credit (Cr)" },
//   { value: "DR", label: "Debit (Dr)" },
// ];

// function UpdateServiceProviders() {
//   const [slab, setSlab] = useState(false);
//   const [slabProvide, setSlabProvide] = useState(false);
//   const [rateType, setRateType] = useState("");
//   const [chargeTypeValue, setChargeTypeValue] = useState("");
//   const [rateTypeProvide, setRateTypeProvide] = useState("");
//   const [isGloabel, setIsGloabel] = useState(false);
//   const [subService, setSubService] = useState(false);
//   const [chargeTypeValueProvide, setChargeTypeValueProvide] = useState("");
//   const [selectSearchValue, setSelectSearchValue]: any = useState("");
//   const [importModal, setImportModal] = useState(false);
//   const [chargeValue, setChargeValue] = useState([
//     {
//       rate_type: "",
//       minimum: "0",
//       maximum: "0",
//       rate: 0,
//       isAdded: false,
//     },
//   ]);
//   const [chargeValueProvide, setChargeValueProvide] = useState([
//     {
//       rate_type: "",
//       minimum: 0,
//       maximum: 0,
//       rate: 0,
//       isAdded: false,
//     },
//   ]);

//   const isSubService = localStorage.getItem("subService");
//   const identifierId = localStorage.getItem("identifierId");

//   const params = useParams();
//   const { data: updateServiceProviderData }: any = useGetData({
//     url: isSubService
//       ? "control_panel/sub/ServiceProvider/"
//       : "control_panel/ServiceProvider/",
//     payload: {
//       page_size: 1,
//       page_number: 1,
//       sp_id: params.serviceProviderId,
//       identifier_id: identifierId,
//     },
//     serarchvalue: selectSearchValue,
//   });

//   const router = useRouter();
//   const { setReload } = Globalcontext();

//   const { data: hsndata }: any = useGetDataSelect({
//     url: "control_panel/hsnsac/",
//     payload: {
//       page_size: 10,
//       page_number: 1,
//       search: selectSearchValue.trim(),
//     },
//     serarchvalue: selectSearchValue,
//   });
//   const hsnoption = hsndata?.data?.results?.map((item: any) => {
//     return {
//       value: item.hsnsac_id,
//       label: `${item.hsnsac_code} (${item.tax_rate}%)`,
//     };
//   });

//   const {
//     setValue,
//     register,
//     handleSubmit,
//     control,
//     watch,
//     formState: { errors, isSubmitting },
//   }: any = useForm({
//     mode: "all",
//     resolver: yupResolver(
//       serviceProviderSchema(isSubService as unknown as boolean),
//     ),
//   });

//   /* -------------------- EXPORT -------------------- */
//   const downloadViaProxy = (fileUrl: string) => {
//     const proxyUrl = "/api/proxy-download?url=" + encodeURIComponent(fileUrl);
//     const link = document.createElement("a");
//     link.href = proxyUrl;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const handleExportClick = async (type: "export" | "demo") => {
//     const formData = new FormData();
//     formData.append("sp_id", `${params.serviceProviderId}`);

//     if (type === "export") {
//       formData.append("is_export", "true");
//     }

//     if (type === "demo") {
//       formData.append("is_demo_export", "true");
//     }

//     const response = await handleExportApi(
//       "control_panel/import-export/ServiceProvider/",
//       formData,
//     );

//     if (!response?.st) {
//       toast.error(response?.msg || "Export failed");
//       return;
//     }

//     toast.success(
//       type === "demo" ? "Demo export successful" : "Export successful",
//     );

//     if (response?.data?.download_url) {
//       downloadViaProxy(response.data.download_url);
//     }
//   };

//   /* -------------------- SUBMIT -------------------- */
//   const onSubmit: SubmitHandler<FieldValues> = async (data) => {
//     if ((!rateType || !rateTypeProvide) && !isGloabel) {
//       toast.error("Charge Rate Type is required");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("sp_id", `${params.serviceProviderId}`);
//     formData.append("charges_type", data.charges_type);
//     formData.append("tds_rate", data.tds_rate);
//     formData.append("hsn_sac", data.hsn_sac);
//     formData.append("tds_type", data.tds_type);
//     formData.append("identifier_id", data.identifier_id || "");

//     if (!isSubService) {
//       formData.append("label", data.label);
//     }

//     if (!isGloabel || isSubService) {
//       formData.append("to_us_charges", JSON.stringify(chargeValue));
//       formData.append("to_provide_charges", JSON.stringify(chargeValueProvide));
//     }

//     const response = await handleServiceProviderUpdate(
//       formData,
//       "control_panel/ServiceProvider/",
//     );

//     if (response?.st) {
//       toast.success("Service Provider updated successfully");
//       localStorage.removeItem("subService");
//       localStorage.removeItem("identifierId");
//       setReload(response);
//       router.back();
//     } else {
//       toast.error(response?.msg || "Update failed");
//     }
//   };

//   /* -------------------- SET DATA -------------------- */
//   useEffect(() => {
//     const data = updateServiceProviderData?.data?.results?.[0];
//     if (!data) return;

//     setValue("label", data.label);
//     setValue("hsn_sac", data.hsn_sac);
//     setValue("tds_rate", data.tds_rate);
//     setValue("tds_type", data.tds_type);
//     setValue("charges_type", data.charge_type);
//     setValue("identifier_id", data.identifier_id);

//     if (data.is_global && data.is_table_config) {
//       setIsGloabel(true);
//     }

//     if (data?.sub_service_provider?.length > 0) {
//       setSubService(true);
//     }
//   }, [updateServiceProviderData, setValue]);

//   return (
//     <>
//       {importModal && (
//         <ImportServiceProviderModal
//           modal={importModal}
//           setModal={setImportModal}
//           importUrl="control_panel/ServiceProvider/import/" // API URL
//         />
//       )}
//       <AddSlabModel
//         setModel={setSlab}
//         model={slab}
//         setChargeValue={setChargeValue}
//         ChargeValue={chargeValue}
//         chargeTypeValue={chargeTypeValue}
//         setChargeTypeValue={setChargeTypeValue}
//       />
//       <AddSlabModel
//         setModel={setSlabProvide}
//         model={slabProvide}
//         setChargeValue={setChargeValueProvide}
//         ChargeValue={chargeValueProvide}
//         chargeTypeValue={chargeTypeValueProvide}
//         setChargeTypeValue={setChargeTypeValueProvide}
//       />

//       <Maincontent>
//         <form onSubmit={handleSubmit(onSubmit)} className="h-full">
//           <Breadcurm
//             title="Update Service Providers"
//             mainlink="Masters / Service providers /"
//             thirdlink="Update service provider"
//             submitbtn="Submit"
//             // importbtn={
//             //   isSubService ||
//             //   updateServiceProviderData?.data?.results[0]
//             //     ?.sub_service_provider !== null
//             //     ? ""
//             //     : "Import"
//             // }
//             // exportbtn={
//             //   isSubService ||
//             //   updateServiceProviderData?.data?.results[0]
//             //     ?.sub_service_provider !== null
//             //     ? ""
//             //     : "Export"
//             // }
//             // demoexportbtn={
//             //   isSubService ||
//             //   updateServiceProviderData?.data?.results[0]
//             //     ?.sub_service_provider !== null
//             //     ? ""
//             //     : "Demo Export"
//             // }
//             handleImportClick={() => setImportModal(true)}
//             handleExportClick={() => handleExportClick("export")}
//             handleDemoExportClick={() => handleExportClick("demo")}
//             updatebtn="Cancel"
//             isSubmitting={isSubmitting}
//             handleUpdateClick={() => {
//               localStorage.removeItem("subService");
//               localStorage.removeItem("identifierId");
//               router.back();
//             }}
//           />

//           {/* <Breadcurm
//             title="update Service providers"
//             mainlink="Masters / Service providers / "
//             thirdlink="update service provider"
//             submitbtn="Submit"
//             importbtn="Import"
//             exportbtn="Export"
//             demoexportbtn="Demo Export"
//             handleExportClick={handleExportClick}
//             updatebtn="Cancel"
//             handleUpdateClick={() => {
//               localStorage.removeItem("subService");
//               localStorage.removeItem("identifierId");
//               router.back();
//             }}
//             isSubmitting={isSubmitting}
//           /> */}
//           <div className=" py-4 w-full overflow-auto h-full pb-[50px] horizontal-scroll ">
//             <div className="px-4 mb-3">
//               <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
//                 <div className="w-full mb-4">
//                   <div className="w-full mb-1 text-left">
//                     <label
//                       className={`text-font14 font-normal text-[--text-color] text-left capitalize  `}
//                     >
//                       Service name
//                     </label>
//                   </div>
//                   <div className="form-control">
//                     {updateServiceProviderData?.data?.results[0]?.service_name}
//                   </div>
//                 </div>
//                 <div className="w-full mb-4">
//                   <div className="w-full mb-1 text-left">
//                     <label
//                       className={`text-font14 font-normal text-[--text-color] text-left capitalize  `}
//                     >
//                       service provider name
//                     </label>
//                   </div>
//                   <div className="form-control">
//                     {updateServiceProviderData?.data?.results[0]?.sp_name}
//                   </div>
//                 </div>
//                 {!isSubService && (
//                   <>
//                     <FormInputText
//                       inputLable="Label"
//                       inputname="label"
//                       register={register}
//                       errors={errors}
//                       mandatory={true}
//                       inputplaceholder="enter label"
//                     />
//                     <FormInputSelect
//                       name="hsn_sac"
//                       selectLabel="hsn"
//                       setSelectSearchValue={setSelectSearchValue}
//                       options={hsnoption}
//                       control={control}
//                       errors={errors}
//                       mandatory={true}
//                     />
//                     <FormInputText
//                       inputLable="tds rate"
//                       inputname="tds_rate"
//                       register={register}
//                       errors={errors}
//                       mandatory={true}
//                       inputplaceholder="enter label"
//                     />
//                   </>
//                 )}
//                 {!subService && (
//                   <FormInputSelect
//                     name="charges_type"
//                     selectLabel="Charge Type"
//                     setSelectSearchValue={""}
//                     options={ChargeTypeOption}
//                     control={control}
//                     errors={errors}
//                     mandatory={true}
//                   />
//                 )}

//                 {!subService &&
//                   updateServiceProviderData &&
//                   (!updateServiceProviderData?.data?.results[0]?.is_global ||
//                     !updateServiceProviderData?.data?.results[0]
//                       ?.is_table_config) && (
//                     <>
//                       {" "}
//                       <ChargeForUs
//                         slab={slab}
//                         setSlab={setSlab}
//                         rateType={rateType}
//                         setRateType={setRateType}
//                         chargeValue={chargeValue}
//                         setChargeValue={setChargeValue}
//                         updateServiceProviderData={updateServiceProviderData}
//                         watch={watch}
//                         // chargeTypeValue={chargeTypeValue}
//                         // setChargeTypeValue={setChargeTypeValue}
//                       />
//                       <ChargeToProvide
//                         slabProvide={slabProvide}
//                         setSlabProvide={setSlabProvide}
//                         rateTypeProvide={rateTypeProvide}
//                         setRateTypeProvide={setRateTypeProvide}
//                         chargeValueProvide={chargeValueProvide}
//                         setChargeValueProvide={setChargeValueProvide}
//                         updateServiceProviderData={updateServiceProviderData}
//                         watch={watch}
//                       />
//                     </>
//                   )}
//               </div>
//             </div>
//           </div>
//         </form>
//       </Maincontent>
//     </>
//   );
// }

// export default UpdateServiceProviders;

// // const downloadViaProxy = (fileUrl: string) => {
// //   const proxyUrl = "/api/proxy-download?url=" + encodeURIComponent(fileUrl);

// //   const link = document.createElement("a");
// //   link.href = proxyUrl;
// //   document.body.appendChild(link);
// //   link.click();
// //   document.body.removeChild(link);
// // };

// // const handleExportClick = async () => {
// //   try {
// //     const formData = new FormData();
// //     formData.append("sp_id", `${params.serviceProviderId}`);
// //     formData.append("is_export", "true");

// //     const response = await handleExportApi(
// //       "control_panel/import-export/ServiceProvider/",
// //       formData
// //     );

// //     if (!response?.st) {
// //       toast.error(response?.msg || "Export failed");
// //       return;
// //     }

// //     toast.success("Export successful");

// //     const downloadUrl = response?.data?.download_url;
// //     downloadViaProxy(downloadUrl);
// //   } catch (error) {
// //     toast.error("Export failed");
// //     console.error(error);
// //   }
// // };

// // // const handleExportClick = async () => {
// // //   try {
// // //     const formData = new FormData();
// // //     formData.append("sp_id", `${params.serviceProviderId}`);
// // //     formData.append("is_export", "true");
// // //     if (demoexportbtn) {
// // //       formData.append("demoexportbtn", "true");
// // //     }
// // //     const response = await handleExportApi(
// // //       "control_panel/import-export/ServiceProvider/",
// // //       formData
// // //     );

// // //     if (!response?.st) {
// // //       toast.error(response?.msg || "Export failed");
// // //       return;
// // //     }

// // //     toast.success("Export successful");

// // //     const downloadUrl = response?.data?.download_url;
// // //     downloadViaProxy(downloadUrl);
// // //   } catch (error) {
// // //     toast.error("Export failed");
// // //     console.error(error);
// // //   }
// // // };

// // const onSubmit: SubmitHandler<FieldValues> = async (data) => {
// //   if ((!rateType || !rateTypeProvide) && !isGloabel) {
// //     toast.error(" Charge Rate Type is required");
// //     return;
// //   }

// //   if (
// //     (chargeValue[0].rate < 0 || chargeValueProvide[0].rate < 0) &&
// //     !isGloabel
// //   ) {
// //     toast.error("please enter rate value");
// //     return;
// //   }

// //   const formData = new FormData();
// //   formData.append("sp_id", `${params.serviceProviderId}`);
// //   formData.append("charges_type", `${data.charges_type}`);

// //   if (!isSubService) {
// //     formData.append("label", data.label);
// //   }
// //   formData.append("tds_rate", `${data.tds_rate}`);
// //   formData.append("hsn_sac", `${data.hsn_sac}`);
// //   formData.append("identifier_id", `${data.identifier_id || ""}`);
// //   formData.append("tds_type", `${data.tds_type}`);

// //   if (!isGloabel || isSubService) {
// //     formData.append("to_us_charges", JSON.stringify(chargeValue));
// //     formData.append("to_provide_charges", JSON.stringify(chargeValueProvide));
// //   }

// //   const response = await handleServiceProviderUpdate(
// //     formData,
// //     "control_panel/ServiceProvider/"
// //   );

// //   if (response?.st === true) {
// //     toast.success("Service Provider updated successfully");
// //     localStorage.removeItem("subService");
// //     router.back();
// //     setReload(response);
// //   } else if (response?.st === "fail") {
// //     toast.error(response?.msg || "service provider already exists.");
// //   } else {
// //     toast.error(response?.msg || "couldn't update service provider.");
// //   }
// // };

// // useEffect(() => {
// //   if (updateServiceProviderData) {
// //     setValue("label", updateServiceProviderData?.data?.results[0]?.label);
// //     setValue("hsn_sac", updateServiceProviderData?.data?.results[0]?.hsn_sac);
// //     setValue(
// //       "tds_type",
// //       updateServiceProviderData?.data?.results[0]?.tds_type
// //     );
// //     setValue(
// //       "identifier_id",
// //       updateServiceProviderData?.data?.results[0]?.identifier_id
// //     );
// //     setValue(
// //       "charges_type",
// //       updateServiceProviderData?.data?.results[0]?.charge_type
// //     );
// //     setValue(
// //       "service_id",
// //       updateServiceProviderData?.data?.results[0]?.service_id
// //     );

// //     // setValue(
// //     //   "charges_type",
// //     //   updateServiceProviderData?.data?.results[0]?.charges_data[0]
// //     //     ?.charges_type
// //     // );
// //     setValue(
// //       "tds_rate",
// //       updateServiceProviderData?.data?.results[0]?.tds_rate
// //     );
// //     if (
// //       updateServiceProviderData?.data?.results[0]?.is_global &&
// //       updateServiceProviderData?.data?.results[0]?.is_table_config
// //     ) {
// //       setIsGloabel(true);
// //     }

// //     console.log(
// //       "updateServiceProviderData[0]?.sub_service_provider::: ",
// //       updateServiceProviderData?.data?.results[0]?.sub_service_provider
// //     );
// //     if (
// //       updateServiceProviderData &&
// //       updateServiceProviderData?.data?.results?.length > 0
// //     ) {
// //       if (
// //         updateServiceProviderData?.data?.results[0]?.sub_service_provider
// //           ?.length > 0
// //       ) {
// //         setSubService(true);
// //       }
// //     }
// //   }
// // }, [updateServiceProviderData]);
