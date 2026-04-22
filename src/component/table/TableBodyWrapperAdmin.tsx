import React from "react";
import MainLoader from "../loaders/MainLoader";
import NoData from "../nodata/NoData";
import TableHeader from "./TableHeader";

export interface headerProps {
  label: string;
  width: string | undefined;
}
interface Props {
  loader: boolean;
  dataLength: number;
  children: React.ReactNode;
  hsnHeader: headerProps[];
  action?: boolean;
  dataSize?: number;
  checkedValue?: [];
  handelChangeIsChecked?: () => void;
}

const TableBodyWrapperAdmin = ({
  loader,
  dataLength,
  children,
  hsnHeader,
  action = true,
  dataSize,
  checkedValue = [],
  handelChangeIsChecked,
}: Props) => {
  return (
    <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-38px)] w-full">
      <table className="w-full border-collapse border-s-0 border-e-0">
        <thead
          className="bg-[--background] sticky top-0 "
          style={{ zIndex: 1 }}
        >
          <tr className="border-b border-[--border]">
            {/* <th>
              <input
                type="checkbox"
                value=""
                checked={dataSize === checkedValue.length}
                onChange={handelChangeIsChecked}
                className="w-[13px] h-[13px] text-[--darkBlue] border-[--border] accent-[--border] rounded-[1px]"
              />
            </th> */}
            {hsnHeader?.map((value, thIndex) => (
              <TableHeader
                key={thIndex}
                value={value}
                thIndex={thIndex}
                totalHeaders={hsnHeader.length}
                action={action}
              />
            ))}
          </tr>
        </thead>
        {loader ? (
          <tbody className="fixed top-[45%] w-full flex justify-center  items-center">
            <tr>
              <td className="text-center ">
                <MainLoader />
              </td>
            </tr>
          </tbody>
        ) : (
          dataLength > 0 && (
            <tbody className="divide-y divide-[--border] ">{children}</tbody>
          )
        )}
        {!loader && dataLength <= 0 && (
          <tbody className="fixed top-[45%] w-full flex justify-center">
            <tr>
              <td className="text-center ">
                <NoData />
              </td>
            </tr>
          </tbody>
        )}

        {/* <TableBodyWrapperAdmin loader={tableLoader} dataLength={dataSize}>
           {renderTableRows}
         </TableBodyWrapperAdmin> */}
      </table>
    </div>
  );
};

export default TableBodyWrapperAdmin;

// if (loader) {
//   return (
//     <tbody className="fixed top-[45%] w-full flex justify-center  items-center">
//       <tr>
//         <td className="text-center ">
//           <MainLoader />
//         </td>
//       </tr>
//     </tbody>
//   );
// }

// if (dataLength > 0) {
//   return <tbody className="divide-y divide-[--border] ">{children}</tbody>;
// }

// return (
//   <tbody className="fixed top-[45%] w-full flex justify-center">
//     <tr>
//       <td className="text-center ">
//         <NoData />
//       </td>
//     </tr>
//   </tbody>
// );
// import React from "react";
// import MainLoader from "../loaders/MainLoader";
// import NoData from "../nodata/NoData";

// interface Props {
//   loader: boolean;
//   dataLength: number;
//   children: React.ReactNode;
// }

// const TableBodyWrapperAdmin = ({ loader, dataLength, children }: Props) => {
//   if (loader) {
//     return (
//       <tbody className="fixed top-[45%] w-full flex justify-center  items-center">
//         <tr>
//           <td className="text-center ">
//             <MainLoader />
//           </td>
//         </tr>
//       </tbody>
//     );
//   }

//   if (dataLength > 0) {
//     return <tbody className="divide-y divide-[--border] ">{children}</tbody>;
//   }

//   return (
//     <tbody className="fixed top-[45%] w-full flex justify-center">
//       <tr>
//         <td className="text-center ">
//           <NoData />
//         </td>
//       </tr>
//     </tbody>
//   );
// };

// export default TableBodyWrapperAdmin;
