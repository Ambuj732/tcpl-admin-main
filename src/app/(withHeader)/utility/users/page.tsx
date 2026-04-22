"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import ActionDropDown from "@/component/dropdowns/ActionDropDown";
import Pagination from "@/component/Pagination";
import Sorting from "@/component/sorting/shorting";
import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import TableRows from "@/component/table/TableRows";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import React, { useState } from "react";
import { FaGripLines } from "react-icons/fa6";
import UserModal from "./UserModal";
import DeleteModel from "@/component/dropdowns/DeleteModel";

const userHeader = [
  { label: "id", width: "w-[1%]" },
  { label: "Username" },
  { label: "User Name" },
  { label: "Email" },
  { label: "Phone" },
  { label: "action", width: "w-[50px]" },
];

const Users = () => {
  const [actionDropDown, setActionDorpDown] = useState(0);
  const [actionOpen, setActionOpen] = useState(false);
  const [updateUser, setUpdateUser] = useState(false);
  const [userItem, setUserItem] = useState({});
  const [userId, setUserId] = useState(0);
  const [deleteModel, setDeleteModel] = useState(false);

  const {
    data: userdata,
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
    url: "web_portal/create-super-admin/",
  });
  return (
    <>
      {updateUser && (
        <UserModal
          model={updateUser}
          setModel={setUpdateUser}
          userItem={userItem}
        />
      )}
      <DeleteModel
        deleteModel={deleteModel}
        setDeleteModel={setDeleteModel}
        id={userId}
        deleteUrl="web_portal/create-super-admin/"
        idKey="admin_id"
      />
      <Maincontent>
        <Breadcurm
          title="Users"
          mainlink="Utility / "
          thirdlink="Users"
          addbtn="Add User"
          handleTabClick={() => {
            setUpdateUser(!updateUser);
            setUserItem({});
          }}
        />
        <Sorting
          page_size={page_size}
          setPage_size={setPage_size}
          setTableSearch={setTableSearch}
        />
        <WithoutTabTableRes>
          <TableWrapper
            loader={tableLoader}
            Header={userHeader as headerProps[]}
            dataLength={dataSize}
          >
            {userdata?.map((item: any, index: number) => (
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
                  item.first_name + " " + item.last_name,
                  item.user_name,
                  item.email,
                  item.contact_number,
                  <div
                    className="cursor-pointer relative flex justify-center"
                    key={item.id}
                    onClick={() => {
                      setActionDorpDown(item.id);
                      setActionOpen(!actionOpen);
                    }}
                  >
                    <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--green]" />
                    {actionDropDown === item.id && actionOpen && (
                      <ActionDropDown
                        setActionDorpDown={setActionDorpDown}
                        actionDropDown={actionDropDown}
                        setUpdateModal={setUpdateUser}
                        updateModal={updateUser}
                        setId={setUserId}
                        id={item.id}
                        item={item}
                        setItem={setUserItem}
                        updateLabel="edit"
                        deleteLabel="delete"
                        setDeleteModel={setDeleteModel}
                        deleteModel={deleteModel}
                        deleteUrl="control_panel//"
                        idKey="id"
                      />
                    )}
                  </div>,
                ].map((cell, cellIndex) => (
                  <TableRows
                    key={cellIndex}
                    cell={cell}
                    thIndex={cellIndex}
                    totalHeaders={userHeader.length}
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
};

export default Users;
