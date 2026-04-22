import { usePathname, useRouter } from "next/navigation";
import React from "react";
import { IoMdArrowDropright } from "react-icons/io";

function SettingSidebar({ sidebararray }: { sidebararray: any }) {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <>
      <div className="w-full lg:w-[30%] h-full hidden lg:block">
        <ul>
          {sidebararray.map((item: any, index: number) => (
            <li
              className={`border-b border-[--border] hover:bg-[--slider-bg] cursor-pointer ${
                pathname.split("/")[2] === item.settingsidebarvalue &&
                "bg-[--slider-bg]"
              }`}
              key={index}
              onClick={() => {
                // setBreadCrumValue(item.tag);
                router.push(`${item.href}`);
              }}
            >
              <div className="w-full px-3 py-3 text-[--text-color] text-font14 font-medium text-left flex justify-between items-center capitalize">
                <p>{item.tag}</p>
                <IoMdArrowDropright className="text-[--green] text-font20 font-bold" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default SettingSidebar;
