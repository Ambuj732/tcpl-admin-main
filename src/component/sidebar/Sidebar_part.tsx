"use client";
import { useMediaQuery } from "@prismane/core/hooks";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { RxDotFilled } from "react-icons/rx";
import { IoMdArrowDropleft } from "react-icons/io";
import { Globalcontext } from "@/global/GlobalContext";
import { useState } from "react";

export const Mainmenu = ({
  href,
  subdata,
  img,
  label,
  submenu,
  setSubmenu,
}: any) => {
  const [pop, setPop] = useState("");
  // const [submenu, setSubmenu] = useState("");
  const pathname = usePathname();
  const { hide, setMobileSidebar, mobileSidebar } = Globalcontext();
  const newPathname = pathname.split("/");
  const { setSearchItem } = Globalcontext();
  const router = useRouter();

  const handelSubmenu = () => {
    if (href) {
      router.push(`${href}`);
      // setSearchItem([]);
      setMobileSidebar(!mobileSidebar);
      setSubmenu("");
    } else {
      if (submenu === label || newPathname[1] === `${label}`) {
        setSubmenu("");
      } else {
        setSubmenu(label);
      }
      // setSearchItem([]);
    }
  };

  return (
    <li
      className="relative group"
      onMouseEnter={() => setPop(`${label}`)}
      onMouseLeave={() => setPop("")}
    >
      <div
        className={`flex ${
          hide ? "lg:justify-start mx-2 px-4" : "lg:justify-center mx-2"
        } items-center gap-2  py-[10px] relative hover:bg-[--background] hover:rounded-md mb-1 cursor-pointer ${
          pathname === `${href}` || newPathname[1] === `${label}`
            ? "bg-[--background] rounded-md"
            : ""
        }`}
        onClick={handelSubmenu}
      >
        <div>{img}</div>
        {hide && (
          <span className="capitalize text-font14 font-semibold flex items-center text-[--text-color]">
            {label}
          </span>
        )}
      </div>
      {pop === `${label}` && !hide && (
        <div
          data-popover
          id="popover-default"
          role="tooltip"
          className={`lg:absolute  relative w-full lg:w-[140px] inline-block right-0 lg:right-[-140px] lg:top-[8px] text-sm shadow-xl transition-opacity duration-300 bg-[--bg-white] border border-[--border]`}
          style={{ zIndex: "1" }}
        >
          <div className=" border-b border-[--border] relative">
            <IoMdArrowDropleft className="absolute text-[--border] size-6 font-semibold -left-4" />
            <h3 className="capitalize text-[--text-color] text-font14 font-semibold  px-3 py-[7px] border-roung">
              {label}
            </h3>
            <div className="w-full ">
              <ul className="m-0 p-0">
                {subdata?.map((item: any, index: number) => (
                  <div key={index}>
                    <Pop_li
                      href={item.href}
                      label={item.label}
                      setPop={setPop}
                    />
                  </div>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
      {subdata ? (
        <>
          {(submenu === `${label}` || newPathname[1] === `${label}`) &&
            hide && (
              <div className=" w-full">
                <ul className="m-0 p-0">
                  {subdata.map((item: any, index: number) => (
                    <div key={index}>
                      <Sub_li
                        href={item.href}
                        label={item.label}
                        pathSegment={item.pathSegment}
                        setMobileSidebar={setMobileSidebar}
                        mobileSidebar={mobileSidebar}
                      />
                    </div>
                  ))}
                </ul>
              </div>
            )}
        </>
      ) : (
        ""
      )}
    </li>
  );
};

// for submenu of side bar
export const Sub_li = ({
  href,
  label,
  setMobileSidebar,
  mobileSidebar,
  pathSegment,
}: {
  href: string;
  label: string;
  setMobileSidebar: any;
  mobileSidebar: boolean;
  pathSegment: string;
}) => {
  const isMobile = useMediaQuery("(max-width: 1024px)");
  const pathname = usePathname();
  const { setSearchItem } = Globalcontext();
  const newPathname = pathname.split("/");

  return (
    <li
      className="w-full flex "
      onClick={() => {
        if (isMobile) {
          setMobileSidebar(!mobileSidebar);
        }
        // setMobileSidebar(!mobileSidebar);
      }}
    >
      <Link href={`${href}`} className="pl-[45px] w-full py-[4px]">
        <span
          className={`text-font12 capitalize flex items-center hover:text-[--green] poppins ${
            pathname === `${href}` || newPathname[2] === `${pathSegment}`
              ? "text-[--green] font-semibold"
              : "text-[--text-color] font-normal"
          }`}
        >
          <RxDotFilled className="mr-1 size-[12px]" />
          {label}
        </span>
      </Link>
    </li>
  );
};

// for close side bar sub menu
export const Pop_li = ({
  href,
  label,
  setPop,
}: {
  href: string;
  label: string;
  setPop: any;
}) => {
  const pathname = usePathname();
  return (
    <li
      className="group w-full hover:bg-[--background] border-roung-b"
      onClick={setPop}
    >
      <Link href={`${href}`} className="w-full px-2 py-[5px] flex ">
        <span
          className={`capitalize  text-font12 poppins flex items-center   ${
            pathname === `${href}`
              ? "text-[--green] font-semibold"
              : "text-[--text-color] font-normal"
          }`}
        >
          <RxDotFilled className="mr-1 size-[12px]" />
          {label}
        </span>
      </Link>
    </li>
  );
};

// "use client";
// import React, { useState } from "react";
// import { GrFormNextLink } from "react-icons/gr";
// import { IoMdArrowBack } from "react-icons/io";
// import Image from "next/image";
// import logo from "@/img/logo.svg";
// import smalllogo from "@/img/small-logo.svg";
// import { IoCloseCircleSharp } from "react-icons/io5";
// import Menu from "../Menu";

// function Sidebar({ sidebar, setSidebar }: any) {
//   const [close, setClose] = useState(false);
//   return (
//     <div
//       className={` ${
//         sidebar
//           ? "w-full max-w-[230px] lg:max-w-[180px] px-3 hidden lg:block"
//           : "w-full lg:max-w-[60px] px-2"
//       }  w-full bg-[--bg-white] fixed  h-[100%] border-e border-[--border]`}
//     >
//       <div className="w-full relative h-full  py-3">
//         {sidebar && (
//           <button
//             type="button"
//             className="w-10 h-10 bg-[--green] rounded-e-full lg:hidden flex justify-center items-center absolute -right-[52px] top-16"
//           >
//             <IoCloseCircleSharp className="text-[--bg-white] text-font22" />
//           </button>
//         )}
//         <ul>
//           <li className="w-full relative mb-3">
//             <button
//               type="button"
//               onClick={() => {
//                 setSidebar(!sidebar);
//               }}
//               className={` ${
//                 sidebar
//                   ? "px-3 flex justify-start items-center"
//                   : "px-0 flex justify-center items-center"
//               } saira text-[--text-color] w-full py-2`}
//             >
//               {sidebar ? (
//                 <Image
//                   src={logo}
//                   width={0}
//                   height={0}
//                   alt=""
//                   // className="max-w-[150px] mx-auto w-full"
//                 />
//               ) : (
//                 <Image src={smalllogo} width={0} height={0} alt="" />
//               )}
//             </button>
//           </li>
//           <Menu sidebar={sidebar} setSidebar={setSidebar} />
//         </ul>
//       </div>
//       <button
//         type="button"
//         className="w-[40px] p-1 h-[40px] rounded-s-md flex justify-center items-center border-[--border] border absolute right-0 bottom-[220px] border-e-0 group shadow-md"
//         onClick={() => {
//           setSidebar(!sidebar);
//         }}
//       >
//         <div className="bg-[--green] rounded-sm p-1 group-hover:bg-[--text-color] transition-all ease-in">
//           {sidebar ? (
//             <IoMdArrowBack className="text-[--bg-white]" />
//           ) : (
//             <GrFormNextLink className="text-[--bg-white]" />
//           )}
//         </div>
//       </button>
//     </div>
//   );
// }

// export default Sidebar;
