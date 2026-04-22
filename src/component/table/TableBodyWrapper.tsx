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
  Header: headerProps[];
  action?: boolean;
}

const TableWrapper = ({
  loader,
  dataLength,
  children,
  Header,
  action = true,
}: Props) => {
  return (
    <div className="overflow-auto horizontal-scroll whitespace-nowrap relative h-[calc(100%-40px)] w-full">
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
                action={action}
              />
            ))}
          </tr>
        </thead>
        {loader && (
          <tbody className="inset-0 flex justify-center items-center absolute h-full bg-[--bg-white] z-10">
            <tr>
              <td className="text-center " colSpan={Header.length + 1}>
                <MainLoader />
              </td>
            </tr>
          </tbody>
        )}
        {dataLength > 0 && (
          <tbody className="divide-y divide-[--border] ">{children}</tbody>
        )}
        {!loader && dataLength <= 0 && (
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
    </div>
  );
};

export default TableWrapper;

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

// const TableWrapper = ({ loader, dataLength, children }: Props) => {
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

// export default TableWrapper;

// import React from "react";
// import TableLoading from "./TableLoading";
// import NoDataFound from "./NoDataFound";
// import NoData from "../nodata/NoData";

// const TableBodyWrapper = ({
//   children,
//   loading = true,
//   allData,
//   bannerHeader,
// }: {
//   children: React.ReactNode;
//   loading: boolean;
//   allData: any;
//   bannerHeader: any;
// }) => {
//   //   if (loading) {
//   //     return (
//   //       //   <div className='flex justify-center items-center' >
//   //       <TableLoading />
//   //       //   </div>
//   //     );
//   //   }

//   //   if (allData?.length > 0) {
//   //     return <tbody className="divide-y divide-[--border] ">{children}</tbody>;
//   //   }

//   return (
//     <tbody className="inset-0 flex justify-center items-center absolute h-full">
//       <tr>
//         <td colSpan={bannerHeader.length + 1} className="text-center ">
//           <NoData />
//         </td>
//       </tr>
//     </tbody>
//     // //   <div className="flex justify-center items-center">
//     // <NoDataFound />
//     // //   </div>
//   );
// };

// export default TableBodyWrapper;
