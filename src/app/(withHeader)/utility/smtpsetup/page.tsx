"use client";
import { handleSmtpUpdateModel } from "@/apiSection/utility/smtpApis";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import FormInputSelect from "@/component/forminputs/FormInputSelect";
import FormInputText from "@/component/forminputs/FormInputText";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import OtpModal from "./OtpModal";

const smtpSchema = yup.object({
  smtp_host: yup.string().required("SMTP Host is required"),
  smtp_port: yup.string().required("SMTP Port is required"),
  smtp_username: yup.string().required("SMTP Username is required"),
  smtp_password: yup.string().required("SMTP Password is required"),
  from_email: yup.string().required("From Email is required"),
  encryption_type: yup.string().required("Encryption Type is required"),
});

const Smtpsetup = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [smtpItem, setSmtpItem] = useState<any>({});
  const [smtpId, setSmtpId] = useState(0);
  const [otpModel, setOtpModel] = useState(false);
  const [smtpData, setSmtpData] = useState<any>({});

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    control,
  } = useForm({
    mode: "all",
    resolver: yupResolver(smtpSchema),
  });

  const { data: smtpdata }: any = useGetDataWithPage({
    url: "control_panel/admin/email-credentials/",
  });

  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append("smtp_id", String(smtpId));
    formData.append("encryption_type", String(data.encryption_type));
    formData.append("smtp_host", String(data.smtp_host));
    formData.append("smtp_port", String(data.smtp_port));
    formData.append("smtp_username", String(data.smtp_username));
    formData.append("smtp_password", String(data.smtp_password));
    formData.append("from_email", String(data.from_email));

    const response = await handleSmtpUpdateModel(
      formData,
      "control_panel/admin/email-credentials/"
    );
    if (response?.st === true) {
      toast.success(response?.msg);
      setOtpModel(true);

      setSmtpData(data);
    } else {
      toast.error(response?.msg || "couldn't upadte smtp.");
    }
  };

  useEffect(() => {
    if (smtpItem) {
      setValue("smtp_host", smtpItem.smtp_host);
      setValue("smtp_port", smtpItem.smtp_port);
      setValue("smtp_username", smtpItem.smtp_username);
      setValue("smtp_password", smtpItem.smtp_password);
      setValue("from_email", smtpItem.from_email);
      setValue("encryption_type", smtpItem.encryption_type);
    }
  }, [smtpItem]);

  return (
    <>
      <OtpModal
        model={otpModel}
        setModel={setOtpModel}
        smtpId={smtpId}
        smtpData={smtpData}
        setIsEdit={setIsEdit}
      />

      <Maincontent>
        <Breadcurm
          title="SMTP Setup"
          mainlink="Utility / "
          thirdlink="SMTP Setup"
        />

        <WithoutTabTableRes>
          <div className="w-full h-[calc(100%-40px)] grid md:grid-cols-2 lg:grid-cols-4 gap-2 overflow-auto  horizontal-scroll  p-4">
            {smtpdata?.map((item: any, index: number) => {
              return (
                <>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div
                      key={index}
                      className="border border-[--border] flex flex-col  p-2"
                    >
                      <p>
                        {isEdit ? (
                          <>
                            <FormInputText
                              inputLable="SMTP Host"
                              inputname="smtp_host"
                              inputplaceholder="SMTP Host"
                              register={register}
                              errors={errors}
                              mandatory={true}
                            />
                          </>
                        ) : (
                          <>
                            <FormInputText
                              inputLable="SMTP Host"
                              inputname="smtp_host"
                              inputplaceholder="SMTP Host"
                              value={item.smtp_host}
                              register={register}
                              errors={errors}
                              mandatory={true}
                              disabled={true}
                            />
                          </>
                        )}
                      </p>
                      <p>
                        {isEdit && smtpId === item.id ? (
                          <>
                            <FormInputText
                              inputLable="user name"
                              inputname="smtp_username"
                              inputplaceholder="user name"
                              register={register}
                              errors={errors}
                              mandatory={true}
                            />
                          </>
                        ) : (
                          <>
                            <FormInputText
                              inputLable="user name"
                              inputname="smtp_username"
                              inputplaceholder="user name"
                              value={item.smtp_username}
                              register={register}
                              errors={errors}
                              mandatory={true}
                              disabled={true}
                            />
                          </>
                        )}
                      </p>
                      <p>
                        {isEdit ? (
                          <>
                            <FormInputText
                              inputLable="SMTP port"
                              inputname="smtp_port"
                              inputplaceholder="SMTP port"
                              register={register}
                              errors={errors}
                              mandatory={true}
                            />
                          </>
                        ) : (
                          <>
                            <FormInputText
                              inputLable="SMTP port"
                              inputname="smtp_port"
                              inputplaceholder="SMTP port"
                              value={item.smtp_port}
                              register={register}
                              errors={errors}
                              mandatory={true}
                              disabled={true}
                            />
                          </>
                        )}
                      </p>
                      <p>
                        {isEdit ? (
                          <>
                            <FormInputText
                              inputLable="SMTP password"
                              inputname="smtp_password"
                              inputplaceholder="SMTP password"
                              register={register}
                              errors={errors}
                              mandatory={true}
                            />
                          </>
                        ) : (
                          <>
                            <FormInputText
                              inputLable="SMTP password"
                              inputname="smtp_password"
                              inputplaceholder="SMTP password"
                              value={item.smtp_password}
                              register={register}
                              errors={errors}
                              mandatory={true}
                              disabled={true}
                            />
                          </>
                        )}
                      </p>
                      <p>
                        {isEdit ? (
                          <>
                            <FormInputText
                              inputLable="from email"
                              inputname="from_email"
                              inputplaceholder="from email"
                              register={register}
                              errors={errors}
                              mandatory={true}
                            />
                          </>
                        ) : (
                          <>
                            <FormInputText
                              inputLable="from email"
                              inputname="from_email"
                              inputplaceholder="from email"
                              value={item.from_email}
                              register={register}
                              errors={errors}
                              mandatory={true}
                              disabled={true}
                            />
                          </>
                        )}
                      </p>
                      <p>
                        {isEdit ? (
                          <>
                            <FormInputSelect
                              selectLabel="encryption type"
                              name="encryption_type"
                              options={[
                                { label: "SSL", value: "SSL" },
                                { label: "TLS", value: "TLS" },
                              ]}
                              setSelectSearchValue={""}
                              control={control}
                              errors={errors}
                              mandatory={true}
                            />
                          </>
                        ) : (
                          <>
                            <FormInputSelect
                              selectLabel="encryption type"
                              name="encryption_type"
                              options={[
                                { label: "SSL", value: "SSL" },
                                { label: "TLS", value: "TLS" },
                              ]}
                              value={{
                                label: item.encryption_type,
                                value: item.encryption_type,
                              }}
                              setSelectSearchValue={""}
                              control={control}
                              errors={errors}
                              mandatory={true}
                              disabled={true}
                            />
                          </>
                        )}
                      </p>

                      <div className="flex justify-end gap-2">
                        {isEdit ? (
                          <>
                            <button
                              type="button"
                              className="button w-fit"
                              onClick={() => {
                                setIsEdit(false);
                              }}
                              disabled={isSubmitting}
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="button w-fit"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? "Saving..." : "Save"}
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            className="button w-fit"
                            onClick={() => {
                              setIsEdit(true);
                              setSmtpId(item?.smtp_id);
                              setSmtpItem(item);
                            }}
                            disabled={isSubmitting}
                          >
                            Edit
                          </button>
                        )}
                      </div>
                    </div>
                  </form>
                </>
              );
            })}
          </div>
        </WithoutTabTableRes>
      </Maincontent>
    </>
  );
};

export default Smtpsetup;
{
  /* <TableWrapper
            loader={tableLoader}
            Header={smtpHeader as headerProps[]}
            dataLength={dataSize}
          >
            {smtpdata?.map((item: any, index: number) => (
              <tr
                key={index}
                className="!border-b !border-[--border] hover:bg-[--background]"
              >
                <th className="tblheader">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  />
                </th>
                {[
                  item.custom_index,
                  item.smtp_host,
                  item.smtp_port,
                  item.smtp_username,
                  item.smtp_password,
                  item.email_use_tls ? "Yes" : "No",
                  item.email_use_ssl ? "Yes" : "No",
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.smtp_id}
                    onClick={() => {
                      setActionDorpDown(item.smtp_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.smtp_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        setUpdateModal={setUpdateSmtp}
                        updateModal={updateSmtp}
                        setId={setSmtpId}
                        id={item.smtp_id}
                        item={item}
                        setItem={setSmtpItem}
                        updateLabel="edit"
                        // deleteLabel="delete"
                        // setDeleteModel={setDeleteModel}
                        // deleteModel={deleteModel}
                        // deleteUrl="control_panel//"
                        // idKey="smtp_id"
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={smtpHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            ))}
          </TableWrapper> */
}
