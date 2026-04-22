import React from "react";
import MainLoader from "../loaders/MainLoader";

const TableLoading = () => {
  return (
    <tbody className="h-full w-full">
      <tr className="">
        <td colSpan={15} className="">
          <div className="w-full flex my-auto justify-center items-center xl:h-[250px] lg:h-[200px] sm:h-[200px] h-[200px]">
            {/* <Image
                          src={Loader}
                          width={150}
                          height={150}
                          alt="Loader"
                          className="mx-auto"
                      /> */}
            <MainLoader />
          </div>
        </td>
      </tr>
    </tbody>
  );
};

export default TableLoading;
