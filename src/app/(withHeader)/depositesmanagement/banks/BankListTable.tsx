import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import React from "react";
import { FaGripLines } from "react-icons/fa6";

const BankListTable = ({
  allData,
  handelUpdateClick,
  handleDeleteClick,
  setBankId,
  setBankItem,
}: {
  allData: any;
  handelUpdateClick: any;
  handleDeleteClick: any;
  setBankId: any;
  setBankItem: any;
}) => {
  const router = useRouter();
  return allData?.map((item: any, index: any) => (
    <tr
      key={item.fr_id}
      className="hover:bg-gray-100 !border-b border-[--border] whitespace-nowrap"
    >
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium">
        {item.bank_details_id}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium">
        {item.bank_name}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium">
        {item?.branch_name}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium">
        {item?.account_number}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium">
        {item.account_type}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium">
        {item.ifsc_code}
      </td>
      <td className="px-4 py-[6px] text-left text-[--text-color] text-font13  border-[--border] whitespace-nowrap font-medium">
        {item.deposite_category.cdm_deposit && "cdm_deposit"} <br />
        {item.deposite_category.counter_deposit && "counter_deposit"} <br />
        {item.deposite_category.online_transaction && "online_transaction"}
      </td>
      <td className="border-l border-[--border] !px-3">
        <div className="flex justify-center items-center ">
          <DropdownMenu>
            <DropdownMenuTrigger className="focus:outline-none">
              <div className="rounded-full  flex justify-center items-center cursor-pointer">
                <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--darkBlue]" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="border-[--border] !w-[100px]"
            >
              <DropdownMenuItem
                onClick={() => {
                  router.push(
                    `/depositesmanagement/banks/bankform/${item.bank_details_id}`
                  );
                  // setBankId(item.bank_details_id);
                  // setBankItem(item);
                  // handelUpdateClick();
                }}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setBankId(item.bank_details_id);
                  handleDeleteClick();
                }}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  ));
};

export default BankListTable;
