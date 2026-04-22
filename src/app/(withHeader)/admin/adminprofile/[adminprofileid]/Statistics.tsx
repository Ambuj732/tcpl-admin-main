import TableWrapper, { headerProps } from "@/component/table/TableBodyWrapper";
import WithoutTabTableRes from "@/component/table/WithoutTabTableRes";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";
import Image from "next/image";
import { useParams } from "next/navigation";
import icon from "@/img/servicec-ion.svg";
import TableRows from "@/component/table/TableRows";
import StatusButton from "@/component/Status";

const hsnHeader = [
  { label: " service name" },
  { label: "sp name" },
  { label: "count" },
  { label: "status", width: "w-[130px]" },
];

const statisticsCards = (title: string, value: string) => {
  return (
    <>
      <div className="bg-white shadow-md rounded-lg p-6 flex justify-between space-x-4">
        <div className="flex items-start justify-start">
          <div className="bg-green-200 text-white rounded-full w-8 h-8 flex items-center justify-center">
            <Image src={icon} width={0} height={0} alt="" className="w-5 h-5" />
          </div>
        </div>
        <div className="text-right whitespace-nowrap">
          <div className="text-font20 font-bold">{value}</div>
          <div className="text-font12 uppercase">{title}</div>
        </div>
      </div>
    </>
  );
};

function Statistics() {
  const params = useParams();
  const { data: statisticsData, tableLoader }: any = useGetDataWithPage({
    url: "control_panel/admin/static/",
    payload: {
      page_size: 20,
      page_number: 1,
      admin_id: params.adminprofileid,
    },
  });

  return (
    <>
      <div className="flex lg:grid grid-cols-4 overflow-x-scroll horizontal-scroll gap-3 p-2">
        {statisticsCards(
          "super distributor",
          `${statisticsData?.super_distributor}`
        )}
        {statisticsCards(
          "master distributor",
          `${statisticsData?.master_distributor}`
        )}
        {statisticsCards("distributor", `${statisticsData?.distributor}`)}
        {statisticsCards("retailer", `${statisticsData?.retailer}`)}
      </div>
      <WithoutTabTableRes WithoutTabTableClass="h-[calc(100%-170px)] md:h-[calc(100%-170px)]">
        <TableWrapper
          loader={tableLoader}
          Header={hsnHeader as headerProps[]}
          dataLength={statisticsData?.service_with_count?.length}
          action={false}
        >
          {statisticsData?.service_with_count?.map(
            (item: any, index: number) => {
              return (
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
                    item.service_label,
                    item.service_name,
                    item.trn_count,
                    <StatusButton
                      statusbar={item.status}
                      key={item.service_label}
                    />,
                  ].map((cell, cellIndex) => (
                    <TableRows
                      key={cellIndex}
                      cell={cell}
                      thIndex={cellIndex}
                      totalHeaders={hsnHeader.length}
                      action={false}
                    />
                  ))}
                </tr>
              );
            }
          )}
        </TableWrapper>
        {/* <Pagination
          page_size={dataSize}
          totalcount={totalItems}
          totalPages={totalPages}
          pageNumber={pageNumber}
          setPageNumber={setPageNumber}
        /> */}
      </WithoutTabTableRes>
    </>
  );
}

export default Statistics;
