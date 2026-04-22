import React from "react";
import { FaBarsStaggered } from "react-icons/fa6";
import { RiCloseCircleFill } from "react-icons/ri";

function SettingHeader({
  title,
  mainlink,
  thirdlink,
}: {
  title: string;
  mainlink: string;
  thirdlink: string;
}) {
  return (
    <div className="w-full border-[--border] border-b px-3 py-2 bg-[--bg-white]">
      <div className="w-full flex justify-between items-center">
        <div className="float-start">
          <h3 className="text-[--text-color] text-font15 md:text-font18 font-semibold capitalize">
            {title}
          </h3>
          <div className="w-full ">
            <ul className="flex gap-x-1">
              <li className="text-[--text-color] text-font11 font-normal capitalize">
                {mainlink}
              </li>

              <li className="text-[--green] text-font11 font-normal capitalize">
                {thirdlink}
              </li>
            </ul>
          </div>
        </div>{" "}
        <button
          type="button"
          //   onClick={() => {
          //     setDrawer(!drawer);
          //   }}
          className="w-[40px] h-[40px] flex justify-center items-center bg-[--hover] lg:hidden"
        >
          <FaBarsStaggered className="text-[--bg-white] text-font20 font-medium" />
        </button>
      </div>
    </div>
  );
}

export default SettingHeader;
