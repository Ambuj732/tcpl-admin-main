"use client";
import {
  DmtChargeSetupGet,
  DmtChargeSetupGetUpdate,
} from "@/apiSection/utility/DmtChargeSetupApis";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import MainLoader from "@/component/loaders/MainLoader";
import NoData from "@/component/nodata/NoData";
import TableHeader from "@/component/table/TableHeader";
import TableRows from "@/component/table/TableRows";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MdCancelPresentation } from "react-icons/md";
import { RiCheckboxLine, RiEdit2Fill } from "react-icons/ri";

const Header = [
  { label: "dmt Name" },
  { label: "rate" },
  { label: "min rate" },
  { label: "rate Type" },
  { label: "charge type" },
  { label: "action", width: "w-[50px]" },
];

const DmtChargeSetup = () => {
  const [dmtChargeSetup, setDmtChargeSetup] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [name, setName] = useState("");
  const [selectedItem, setSelectedItem] = useState<any>({});
  const [loader, setLoader] = useState(false);

  const getDmtChargeSetupData = async () => {
    setLoader(true);
    const response = await DmtChargeSetupGet();
    if (response?.status === "success") {
      setDmtChargeSetup(response?.data);
    }
    setLoader(false);
  };

  useEffect(() => {
    getDmtChargeSetupData();
  }, []);

  const {
    register,
    setValue,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "all",
  });

  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append(selectedItem.dmt_key, JSON.stringify(data));

    const response = await DmtChargeSetupGetUpdate(formData);

    if (response.status === "success") {
      setIsEdit(false);
      setName("");
      setSelectedItem({});
      getDmtChargeSetupData();
    }
  };

  useEffect(() => {
    if (selectedItem) {
      setValue("rate", selectedItem.rate);
      setValue("rate_type", selectedItem.rate_type);
      setValue("charge_type", selectedItem.charge_type);
      setValue("dmt_name", selectedItem.dmt_name);
      setValue("sp_id", selectedItem.sp_id);
      setValue("dmt_key", selectedItem.dmt_key);
    }
  }, [selectedItem]);

  useEffect(() => {
    if (watch("rate_type") === "is_flat") {
      setValue("min_rate", 0);
    }
  }, [watch("rate_type")]);

  return (
    <>
      <Maincontent>
        <Breadcurm
          title="Dmt Charge Setup"
          mainlink="Utility / "
          thirdlink="Dmt Charge Setup"
        />
        <div className="w-full">
          <form onSubmit={handleSubmit(onSubmit)}>
            <table className="w-full border-collapse border-s-0 border-e-0">
              <thead
                className="bg-[--background] sticky top-0 "
                style={{ zIndex: 1 }}
              >
                <tr className="border-b border-[--border]">
                  <th className="tblheader w-[30px]">
                    <input
                      type="checkbox"
                      className="w-[13px] h-[13px] text-[--darkBlue] border-[--border] accent-[--border] rounded-[1px]"
                    />
                  </th>
                  {Header?.map((value, thIndex) => (
                    <TableHeader
                      key={thIndex}
                      value={value}
                      thIndex={thIndex}
                      totalHeaders={Header.length}
                      action={true}
                    />
                  ))}
                </tr>
              </thead>
              {loader && (
                <tbody className="inset-0 flex justify-center items-center absolute h-full">
                  <tr>
                    <td className="text-center " colSpan={Header.length + 1}>
                      <MainLoader />
                    </td>
                  </tr>
                </tbody>
              )}
              {dmtChargeSetup?.length > 0 && (
                <tbody className="divide-y divide-[--border] ">
                  {dmtChargeSetup?.map((item: any, index: any) => (
                    <tr
                      key={index}
                      className="!border-b !border-[--border] hover:bg-[--background]"
                    >
                      <th className="tblheader w-[30px]">
                        <input
                          type="checkbox"
                          className="w-[13px] h-[13px] text-[--darkBlue] border-[--border] accent-[--border] rounded-[1px]"
                        />
                      </th>
                      {[
                        item.dmt_name,
                        isEdit && name === item.dmt_name ? (
                          <FormInputText
                            inputLable="rate"
                            inputname="rate"
                            inputplaceholder="enter rate "
                            register={register}
                            errors={errors}
                            mandatory
                          />
                        ) : (
                          item.rate
                        ),
                        <>
                          {isEdit && name === item.dmt_name ? (
                            <FormInputText
                              inputLable="min rate"
                              inputname="min_rate"
                              inputplaceholder="enter min rate "
                              register={register}
                              errors={errors}
                              mandatory
                              disabled={watch("rate_type") === "is_flat"}
                            />
                          ) : (
                            item.min_rate || 0
                          )}
                        </>,
                        isEdit && name === item.dmt_name ? (
                          <FormInputSelect
                            name="rate_type"
                            options={[
                              { label: "Fixed", value: "is_flat" },
                              { label: "percentage", value: "is_percent" },
                            ]}
                            selectLabel="rate type"
                            setSelectSearchValue={""}
                            control={control}
                            errors={errors}
                            mandatory
                          />
                        ) : (
                          item.rate_type
                        ),
                        isEdit && name === item.dmt_name ? (
                          <FormInputSelect
                            name="charge_type"
                            options={[
                              { label: "CR", value: "CR" },
                              { label: "DR", value: "DR" },
                            ]}
                            selectLabel="charge type"
                            setSelectSearchValue={""}
                            control={control}
                            errors={errors}
                            mandatory
                          />
                        ) : (
                          item.charge_type
                        ),

                        <>
                          <div className="flex justify-center items-center">
                            {isEdit && name === item.dmt_name ? (
                              <>
                                {" "}
                                <button type="submit">
                                  <RiCheckboxLine
                                    size={25}
                                    className="text-[--green] cursor-pointer"
                                  />
                                </button>{" "}
                                <p
                                  onClick={() => {
                                    setIsEdit(false);
                                    setName("");
                                    setSelectedItem({});
                                  }}
                                >
                                  <MdCancelPresentation
                                    size={25}
                                    className="text-[--green] cursor-pointer"
                                  />
                                </p>
                              </>
                            ) : (
                              <p
                                onClick={() => {
                                  setIsEdit(true);
                                  setName(item.dmt_name);
                                  setSelectedItem(item);
                                }}
                              >
                                <RiEdit2Fill
                                  size={15}
                                  className="text-[--green] cursor-pointer"
                                />
                              </p>
                            )}
                          </div>
                        </>,
                      ].map((cell, cellIndex) => (
                        <TableRows
                          key={cellIndex}
                          cell={cell}
                          thIndex={cellIndex}
                          totalHeaders={Header.length}
                          action={true}
                        />
                      ))}
                    </tr>
                  ))}
                </tbody>
              )}
              {!loader && dmtChargeSetup?.length <= 0 && (
                <tbody className="inset-0 flex justify-center items-center absolute h-full">
                  <tr>
                    <td className="text-center " colSpan={Header.length + 1}>
                      <NoData />
                    </td>
                  </tr>
                </tbody>
              )}

              {/* <TableWrapper loader={tableLoader} dataLength={dataSize}>
           {renderTableRows}
         </TableWrapper> */}
            </table>
          </form>
        </div>
      </Maincontent>
    </>
  );
};

export default DmtChargeSetup;
