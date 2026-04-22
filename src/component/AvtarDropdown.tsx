import React from "react";
import Link from "next/link";
import { IoMdArrowDropup } from "react-icons/io";
import { handleLogout } from "@/component/aipcalls/Submit";
function AvtarDropdown({ avtar, setAvtar }: { avtar: boolean; setAvtar: any }) {
  const profile = [
    { url: "/profile", label: "profile" },
    // { url: "/setting/rolesetup", label: "setting" },
  ];
  return (
    <div className="absolute top-[48px] border border-[--border] min-w-[150px] bg-[--bg-white] w-full right-0 shadow-md">
      <IoMdArrowDropup className="absolute -top-[20px] right-1 text-[--border] size-8 " />
      <ul>
        {/* {profile.map((item, Index) => (
          <li
            className="relative border-b border-[--border] hover:bg-[--background] group transition-all ease-in"
            key={Index}
            onClick={() => setAvtar(!avtar)}
          >
            <Link
              href={item.url}
              className="saira text-[--text-color] w-full text-font13 font-medium tracking-wide capitalize px-2 py-[6px] flex justify-start items-center"
            >
              {item.label}
            </Link>
          </li>
        ))} */}
        <li
          className="relative border-b border-[--border] hover:bg-[--background] group transition-all ease-in"
          onClick={() => handleLogout()}
        >
          <button
            type="button"
            className="saira text-[--text-color] w-full text-font13 font-medium tracking-wide capitalize px-2 py-[6px] flex justify-start items-center "
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default AvtarDropdown;
