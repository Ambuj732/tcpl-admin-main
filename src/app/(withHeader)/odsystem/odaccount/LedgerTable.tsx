
function LedgerTable({ data, selectedRows, setSelectedRows }: any) {
  if (!data || data.length === 0) return null;

  const totalSelectedAmount = data
    .filter((item: any) => selectedRows.includes(item.ledger_id))
    .reduce((acc: number, item: any) => acc + parseFloat(item.amount || 0), 0);

  const handleSelect = (id: any) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((x: any) => x !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedRows.length === data.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(data.map((i: any) => i.ledger_id));
    }
  };

  return (
    <div className="my-4 h-full border border-[--border] px-3 py-1 rounded bg-white">
      <h2 className="font-semibold mb-1 text-[17px]">Ledger Records</h2>

      <div className="max-h-[233px] overflow-y-auto horizontal-scroll">
        <table className="w-full text-sm border border-[--border]">
          <thead className="bg-gray-100 sticky -top-[0px] z-1">
            <tr>
              <th className="tblheader w-[30px] ">
                <input
                  type="checkbox"
                  className="w-[13px] h-[13px] text-[--darkBlue] border-[--border] accent-[--border] rounded-[1px]"
                  checked={selectedRows.length === data.length}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                ID
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                Created At
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                Name
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                Contact No
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                Amount
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                Direction
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                Entry Type
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                Is Charge
              </th>
              <th className="px-2 py-1 font-semibold text-[14px] border border-[--border] text-nowrap">
                Ledger Label
              </th>
            </tr>
          </thead>

          <tbody>
            {data?.map((item: any) => (
              <tr key={item.ledger_id}>
                <td className="tblheader">
                  <input
                    type="checkbox"
                    className="w-[13px] h-[13px] text-[--darkBlue] border-[--border] accent-[--border] rounded-[1px]"
                    checked={selectedRows.includes(item.ledger_id)}
                    onChange={() => handleSelect(item.ledger_id)}
                  />
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  {item.custom_index}
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  {item.created_at}
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  {item.user_name}
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  {item.contact_no}
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  {item.amount}
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  {item.direction}
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  {item.entry_type}
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  {item.is_charge ? "Yes" : "No"}
                </td>
                <td className="px-2 py-1 border border-[--border] text-[13px]">
                  <div className="relative group">
                    <span className="inline-block truncate w-[150px]">
                      {item.ledger_label?.slice(0, 40) || "-"}
                    </span>
                    <div className="absolute left-0 bottom-0 mb-1 hidden group-hover:block bg-gray-700 text-white text-xs p-1 z-20 rounded">
                      {item.ledger_label}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 text-right font-semibold text-[14px]">
        Total Selected Amount: <span>{totalSelectedAmount.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default LedgerTable;
