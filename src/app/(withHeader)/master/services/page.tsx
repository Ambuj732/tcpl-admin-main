"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Pagination from "@/component/Pagination";
import Switchbutton from "@/component/Switchbutton";
import { handelToggel } from "@/component/aipcalls/Submit";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import DeleteModel from "@/component/dropdowns/DeleteModel";
import Sorting from "@/component/sorting/shorting";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaGripLines } from "react-icons/fa6";
import ServiceChargeModel from "../service_providers/ServiceChargeModel";
import PriorityModel from "./PriorityModel";
import ServiceAssignAdminModalH from "./ServiceAssignAdminModelH";
import Updateservices from "./Updateservices";
import Servicemodel from "./servicemodel";

const serviceHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "Service Name" },
  { label: "Notes" },
  { label: "on / off", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

function Service() {
  const [optionSelect, setOptionSelect] = useState("select...");
  const [serviceModel, setServiceModel] = useState(false);
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [serviceId, setSreviceId] = useState(0);
  const [serviceItem, setServiceItem] = useState({});
  const [serviceUpdate, setServiceUpdate] = useState(false);
  const [actionOpen, setActionOpen] = useState(false);
  const [deleteModel, setDeleteModel] = useState(false);
  const [priorityModel, setPriorityModel] = useState(false);
  const [serviceChargeModel, setServiceChargeModel] = useState(false);
  const handleTabClick = () => {
    setServiceModel(!serviceModel);
  };

  const [assignAdminModel, setAssignAdminModel] = useState(false);
  const [adminServiceId, setAdminServiceId] = useState(0);
  const [modalLoader, setModalLoader] = useState(false);

  const [selectedServiceId, setSelectedServiceId] = useState(0);

  const {
    data: serviceProviderdata,
    // setData,
    // tableLoader,
    // page_size,
    // setPage_size,
    // pageNumber,
    // setPageNumber,
    // setTableSearch,
    // totalItems,
    // totalPages,
    // dataSize,
  }: any = useGetDataWithPage({
    url: "control_panel/ServiceProvider/",
  });

  const {
    data: servicesdata,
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
    url: "control_panel/SaService/",
  });

  const handelTooggel = async (
    id: any,
    isdeactive: any,
    url: any,
    key: any,
  ) => {
    const toggelValue = await handelToggel({
      id: id,
      isdeactive: !isdeactive,
      url: url,
      idKey: key,
    });
    if (toggelValue) {
      if (toggelValue?.st === true) {
        toast.success(toggelValue?.msg);
        setData((prevData: any) => {
          const updatedResults = prevData?.map((item: any) =>
            item.service_id === id
              ? { ...item, is_deactive: !item.is_deactive }
              : item,
          );

          return updatedResults;
        });
      }
    }
  };
  return (
    <>
      {assignAdminModel && (
        <div className="fixed md:inset-0 z-[5]">
          <ServiceAssignAdminModalH
            modal={assignAdminModel}
            setModal={setAssignAdminModel}
            adminServiceId={adminServiceId}
            setAdminServiceId={setAdminServiceId}
            modalLoader={modalLoader}
            setModalLoader={setModalLoader}
            serviceProviderdata={serviceProviderdata}
            serviceId={selectedServiceId}
          />
        </div>
      )}
      {priorityModel && (
        <PriorityModel
          model={priorityModel}
          setModel={setPriorityModel}
          setAssignAdminModel={setAssignAdminModel}
        />
      )}
      <ServiceChargeModel
        model={serviceChargeModel}
        setModel={setServiceChargeModel}
        serviceId={serviceId}
      />
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={serviceId}
        deleteUrl="control_panel/SaService/"
        idKey="service_id"
      />
      <Updateservices
        setModel={setServiceUpdate}
        model={serviceUpdate}
        serviceItem={serviceItem}
        setServiceItem={setServiceItem}
        serviceId={serviceId}
      />
      <Servicemodel setModel={setServiceModel} model={serviceModel} />
      <Maincontent>
        <Breadcurm
          title="Services"
          mainlink="Masters / Services"
          // addbtn="Add Services"
          handleTabClick={handleTabClick}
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
            Header={serviceHeader as headerProps[]}
            dataLength={dataSize}
          >
            {servicesdata?.map((item: any, index: number) => (
              <tr key={index} className="!border-b border-[--border]">
                <th className="tblheader">
                  <input
                    id="default-checkbox"
                    type="checkbox"
                    value=""
                    className="w-[13px] h-[13px] text-[--green] border-[--border] focus:ring-[--border] accent-[--border] rounded-[1px]"
                  />
                </th>
                {[
                  item.service_id,
                  item.service_name,
                  item?.description?.length > 60
                    ? item.description.slice(0, 60) + "..."
                    : item.description,
                  <div
                    className="flex justify-center items-center"
                    key={item.service_id}
                    onClick={() => !item.is_deactive}
                  >
                    <Switchbutton
                      id={item.service_id}
                      isdeactive={item.is_deactive}
                      toggelclick={() =>
                        handelTooggel(
                          item.service_id,
                          item.is_deactive,
                          "control_panel/SaService/",
                          "service_id",
                        )
                      }
                    />
                  </div>,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.service_id}
                    onClick={() => {
                      setActionDorpDown(item.service_id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.service_id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        setUpdateModal={setServiceUpdate}
                        updateModal={serviceUpdate}
                        setId={setSreviceId}
                        id={item.service_id}
                        item={item}
                        setItem={setServiceItem}
                        updateLabel="edit"
                        deleteLabel="delete"
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        deleteUrl="control_panel/SaService/"
                        idKey="service_id"
                        extraBtn={item.service_id === 2 && "priority update"}
                        handelExtraBtn={() => {
                          setSelectedServiceId(item.service_id);
                          setPriorityModel(!priorityModel);
                        }}
                        // handelExtraBtn={() => {
                        //   setServiceChargeModel(!serviceChargeModel);
                        //   setSreviceId(item.service_id);
                        // }}
                        // viewUrlLabel={item.is_global ? "view" : ""}
                        // viewUrl={`/subservices/${item.service_id}`}
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={serviceHeader.length}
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

export default Service;
