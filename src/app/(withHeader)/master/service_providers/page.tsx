"use client";
import { handleExportApi } from "@/apiSection/master/serviceProviderApi";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import Switchbutton from "@/component/Switchbutton";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaGripLines } from "react-icons/fa6";
import CredentialsModal from "./CredentialsModal";
import ImportServiceProviderModal from "./ImportServiceProviderModal";
import ServiceAssignAdminModal from "./ServiceAssignAdminModal";
import ServiceChargeModel from "./ServiceChargeModel";
import { MdAssignmentInd } from "react-icons/md";
import { GrServices } from "react-icons/gr";

const serviceProviderHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "Service Name" },
  { label: "Provider Name" },
  { label: "Service Provider name" },
  { label: "tds rate" },
  { label: "hsn / sac" },
  { label: "Label" },
  { label: "charges exist" },
  { label: "Assign service" },
  { label: "action", width: "w-[50px]" },
];

function ServiceProvider() {
  const router = useRouter();
  const [optionSelect, setOptionSelect] = useState("select...");
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [serviceId, setServiceId] = useState(0);
  const [credentialsItem, setCredentialsItem] = useState({});
  const [actionOpen, setActionOpen] = useState(false);
  const [serviceModel, setServiceModel] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);
  const [credentialsModel, setCredentialsModel] = useState(false);
  const [assignAdminModel, setAssignAdminModel] = useState(false);
  const [adminServiceId, setAdminServiceId] = useState(0);
  // const [importModal, setImportModal] = useState(false);

  const [modalLoader, setModalLoader] = useState(false);

  const {
    data: serviceProviderdata,
    setData,
    tableLoader,
    page_size,
    setPage_size,
    pageNumber,
    setPageNumber,
    setTableSearch,
    totalItems,
    totalPages,
    dataSize,
  }: any = useGetDataWithPage({
    url: "control_panel/ServiceProvider/",
  });
  const handleAssignAdminOpen = (item: any) => {
    if (item.related_id) return;

    setAssignAdminModel(true);
    setAdminServiceId(item.sp_id);
  };

  // const downloadViaProxy = (fileUrl: string) => {
  //   const proxyUrl = "/api/proxy-download?url=" + encodeURIComponent(fileUrl);

  //   const link = document.createElement("a");
  //   link.href = proxyUrl;
  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);
  // };

  // const handleExportClick = async () => {
  //   try {
  //     const response = await handleExportApi(
  //       "control_panel/import-export/ServiceProvider/",
  //       { is_export: "true" }
  //     );

  //     if (!response?.st) {
  //       toast.error(response?.msg || "Export failed");
  //       return;
  //     }

  //     toast.success("Export successful");

  //     const downloadUrl = response?.data?.download_url;
  //     downloadViaProxy(downloadUrl);
  //   } catch (error) {
  //     toast.error("Export failed");
  //     console.error(error);
  //   }
  // };

  /* ---------------- UI ---------------- */

  return (
    <>
      {/* {importModal && (
        <ImportServiceProviderModal
          modal={importModal}
          setModal={setImportModal}
          importUrl="control_panel/ServiceProvider/import/" // API URL
        />
      )} */}

      {assignAdminModel && (
        <ServiceAssignAdminModal
          modal={assignAdminModel}
          setModal={setAssignAdminModel}
          adminServiceId={adminServiceId}
          setAdminServiceId={setAdminServiceId}
          modalLoader={modalLoader}
          setModalLoader={setModalLoader}
          serviceProviderdata={serviceProviderdata}
        />
      )}
      <CredentialsModal
        modal={credentialsModel}
        setModel={setCredentialsModel}
        credentialsItem={credentialsItem}
        setCredentialsItem={setCredentialsItem}
      />
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={serviceId}
        deleteUrl="control_panel/ServiceProvider/"
        idKey="sp_id"
      />
      <ServiceChargeModel
        model={serviceModel}
        setModel={setServiceModel}
        serviceId={serviceId}
      />
      <Maincontent>
        <Breadcurm
          title="Service providers"
          mainlink="Masters / Service providers"
          url="/master/service_providers/create_service_providers"
          // importbtn="Import"
          // handleImportClick={() => setImportModal(true)}
          // exportbtn="Export"
          // handleExportClick={handleExportClick}
        />

        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          optionSelect={optionSelect}
          setTableSearch={setTableSearch}
        />
        <WithoutTabTableRes>
          <TableWrapper
            loader={tableLoader}
            Header={serviceProviderHeader as headerProps[]}
            dataLength={dataSize}
          >
            {serviceProviderdata?.map((item: any, index: number) => (
              <tr
                className="!border-b !border-[--border] hover:bg-[--background]"
                key={item.sp_id}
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
                  item.sp_id,
                  item.service_name,
                  item.provider_name,
                  item.sp_name,
                  item.tds_rate,
                  item.hsn_sac_code,
                  item.label,
                  item.charges_existing === "True" ? (
                    <p key={item.sp_id} className="uppercase text-green-500">
                      true
                    </p>
                  ) : item.charges_existing === "Partially True" ? (
                    <p key={item.sp_id} className="uppercase text-yellow-500">
                      Partially True
                    </p>
                  ) : (
                    <p key={item.sp_id} className="uppercase text-red-500">
                      false
                    </p>
                  ),

                  <GrServices
                    key={item.sp_id}
                    size={25}
                    onClick={() => handleAssignAdminOpen(item)}
                    className={`
                                transition-all duration-200
                                rounded
                                p-[2px]

                                ${
                                  item.related_id
                                    ? "cursor-not-allowed opacity-40 text-gray-400"
                                    : "cursor-pointer"
                                }

                                ${
                                  item.is_deactive
                                    ? "text-red-500"
                                    : "text-[--green]"
                                }
                              `}
                  />,
                  // <div
                  //   className="flex justify-center items-center"
                  //   key={item.sp_id}
                  //   onClick={() => !item.is_deactive}
                  // >
                  //   <Switchbutton
                  //     id={item.sp_id}
                  //     isdeactive={item.is_deactive}
                  //     disabled={item.related_id}
                  //     toggelclick={() => {
                  //       setAssignAdminModel(true);
                  //       setAdminServiceId(item.sp_id);
                  //     }}
                  //   />
                  // </div>,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.sp_id}
                    onClick={() => {
                      setActionDorpDown(item.sp_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.sp_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        id={item.sp_id}
                        item={item}
                        setId={setServiceId}
                        setUpdateModal={setServiceModel}
                        updateModal={serviceModel}
                        updateUrlLabel="edit"
                        updateUrl={`/master/service_providers/${item.sp_id}`}
                        deleteLabel="delete"
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        deleteUrl="control_panel/ServiceProvider/"
                        idKey="sp_id"
                      >
                        {item.sub_service_provider &&
                          item.sub_service_provider.length > 0 && (
                            <li
                              onClick={() => {
                                router.push(`/subservices/${item.sp_id}`);
                              }}
                              className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                            >
                              <a type="button">view subService</a>
                            </li>
                          )}
                        <li
                          onClick={() => {
                            setCredentialsModel(true);
                            setCredentialsItem(item);
                          }}
                          className=" border-b-[1px] border-b-[--border] hover:bg-[--background] flex justify-center items-center py-[6px] px-2 text-font13 text-[--text-color] font-medium capitalize text-center"
                        >
                          <a type="button">add credentials </a>
                        </li>
                      </ActionDropDown>
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={serviceProviderHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            ))}
          </TableWrapper>
          <Pagination
            page_size={dataSize}
            totalcount={totalItems}
            totalPages={totalPages}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
          />
        </WithoutTabTableRes>
      </Maincontent>
    </>
  );
}

export default ServiceProvider;
{
  /* {tableLoader ? (
  <MainLoader />
) : (
  <>
    {serviceProviderdata?.data?.results?.length > 0 ? (
      <>
        <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-44px)] w-full">
          <table className="w-full border-collapse border-s-0 border-e-0">
            <thead className="bg-[--background] sticky top-0 z-[1]">
              <tr className="border-b border-[--border]">
                <th className="tblheader w-[30px]">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  />
                </th>
                {serviceProviderHeader.map((value, thIndex) => (
                  <TableHeader
                    value={value}
                    key={thIndex}
                    thIndex={thIndex}
                    totalHeaders={serviceProviderHeader.length}
                    action={true}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {serviceProviderdata?.data?.results?.map(
                (item: any, index: number) => (
                  <tr
                    className="border-b border-[--border]"
                    key={item.sp_id}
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
                      item.sp_id,
                      item.service_name,
                      item.sp_name,
                      item.hsn_sac?.hsnsac_code,
                      // item.charges_data[0]?.minimum,
                      // item.charges_data[0]?.maximum,
                      item.label,
                      // <StatusButton
                      //   statusbar={item.status
                      //     .replace(/\s+/g, "")
                      //     .toUpperCase()}
                      //   key={item.sp_id}
                      // />,
                      <div
                        className="flex justify-center items-center"
                        key={item.sp_id}
                        onClick={() => !item.is_deactive}
                      >
                        <Switchbutton
                          id={item.sp_id}
                          isdeactive={item.is_deactive}
                          toggelclick={() =>
                            handelTooggel(
                              item.sp_id,
                              item.is_deactive,
                              "control_panel/ServiceProvider/",
                              "sp_id"
                            )
                          }
                        />
                      </div>,
                      <div
                        className="cursor-pointer relative flex justify-center"
                        key={item.sp_id}
                        onClick={() => {
                          setActionDorpDown(item.sp_id);
                          setActionOpen(!actionOpen);
                        }}
                      >
                        <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                        {actionDropDown === item.sp_id &&
                          actionOpen && (
                            <ActionDropDown
                              setActionDorpDown={setActionDorpDown}
                              actionDropDown={actionDropDown}
                              id={item.sp_id}
                              item={item}
                              setId={setServiceId}
                              updateLabel="view charges"
                              setUpdateModal={setServiceModel}
                              setItem={setServiceItem}
                              updateModal={serviceModel}
                              updateUrlLabel="edit"
                              updateUrl={`/master/service_providers/${item.sp_id}`}
                              deleteLabel="delete"
                              setDeleteModel={setDeleteModel}
                              deleteModel={deleteModel}
                              deleteUrl="control_panel/ServiceProvider/"
                              idKey="sp_id"
                            />
                          )}
                      </div>,
                    ].map((cell, cellIndex) => (
                      <TableRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={serviceProviderHeader.length}
                        action={true}
                      />
                    ))}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </>
    ) : (
      <NoData />
    )}
  </>
)} */
}
