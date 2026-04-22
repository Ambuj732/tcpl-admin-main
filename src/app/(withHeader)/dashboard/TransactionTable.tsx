import DashBoardStatus from "@/component/DashBoardStatus";
import React from "react";

function TransactionTable() {
  const transaction = [
    {
      time: "21 July 2022",
      hash: "BSCHash",
      Amount: "22,780.55",
      Status: "Successful",
    },
 
  ];
  return (
    <div className="grid grid-cols-12 gap-x-4">
      <div className="col-span-full md:col-span-8">
        <div className="w-full bg-[--bg-white] rounded-lg shadow-lg mb-3 overflow-auto horizontal-scroll whitespace-nowrap">
          <table className="w-full">
            <thead className="sticky top-0 z-[1] border border-[--border] bg-[--bg-white]">
              <tr>
                <th className="text-[--text-color] text-font14 font-medium text-left capitalize px-3 py-2">
                  Time
                </th>
                <th className="text-[--text-color] text-font14 font-medium text-center capitalize px-3 py-2">
                  Transaction Hash
                </th>
                <th className="text-[--text-color] text-font14 font-medium text-center capitalize px-3 py-2">
                  Amount
                </th>
                <th className="text-[--text-color] text-font14 font-medium text-center capitalize px-3 py-2">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {transaction.map((item, index) => (
                <tr key={index}>
                  <td className="text-[--text-color] text-font14 font-medium text-left capitalize px-3 py-2">
                    {item.time}
                  </td>
                  <td className="text-[--text-color] text-font14 font-medium text-center capitalize px-3 py-2">
                    {item.hash}
                  </td>
                  <td className="text-[--text-color] text-font14 font-medium text-center capitalize px-3 py-2">
                    {item.Amount}
                  </td>
                  <td className="text-[--text-color] text-font14 font-medium text-center capitalize px-3 py-2">
                    <DashBoardStatus statusbar={item.Status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="col-span-full"></div>
    </div>
  );
}

export default TransactionTable;
