"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import Tabs from "@/component/Tabs";
import { Globalcontext } from "@/global/GlobalContext";
import useGetData from "@/lib/hooks/useGetData";
import { useParams } from "next/navigation";
import { useState } from "react";
import Activities from "./Activities";
import Permission from "./Permission";
import Profile from "./Profile";
import Statistics from "./Statistics";

const adminTab = [
  { id: 1, tb: "Profile", setvalue: "profile" },
  { id: 2, tb: "Activities", setvalue: "activities" },
  { id: 3, tb: "Statistics", setvalue: "statistics" },
  { id: 3, tb: "Servics & charge", setvalue: "services & charge" },
];

function AdminProfile() {
  const { reload } = Globalcontext();

  const [serviceModel, setServiceModel] = useState(false);
  const [adminTabValue, setAdminTabValue] = useState("profile");

  const params = useParams();

  const { data: adminProfileData, setData }: any = useGetData({
    url: "control_panel/SaAdmin/",
    payload: {
      page_size: 1,
      page_number: 1,
      admin_id: params.adminprofileid,
    },
    refresh: reload,
  });
  const name = adminProfileData?.data?.admin?.name;
  const contact_no = adminProfileData?.data?.admin?.contact_no;
  const email = adminProfileData?.data?.admin?.email;
  const company_name = adminProfileData?.data?.admin?.company_name;
  return (
    <Maincontent>
      <Breadcurm
        title="Admin Overview"
        mainlink="Admin / Admin Overview /"
        url={`/admin/updateprofile/${params.adminprofileid}`}
        thirdlink={adminTabValue}
        adminName={name}
        adminContact={contact_no}
        adminEmail={email}
        companyName={company_name}
        // adminName="vkbkjbksbskjbkjdbvkjbdfvkdjvcbdkvjbvkjdvbkvjbvkjdbvdkjvbdvkjbkjdvbdv"
        // adminContact="vkbkjbksbskjbkjdbvkjbdfvkdjvcbdkvjbvkjdvbkvjbvkjdbvdkjvbdvkjbkjdvbdv"
        // adminEmail="vkbkjbksbskjbkjdbvkjbdfvkdjvcbdkvjbvkjdvbkvjbvkjdbvdkjvbdvkjbkjdvbdv"
        // companyName="vkbkjbksbskjbkjdbvkjbdfvkdjvcbdkvjbvkjdvbkvjbvkjdbvdkjvbdvkjbkjdvbdv"
      />
      <Tabs
        setAboutTab={setAdminTabValue}
        aboutTab={adminTabValue}
        array={adminTab}
      />
      {adminTabValue === "profile" && (
        <Profile adminProfileData={adminProfileData} />
      )}
      {adminTabValue === "activities" && <Activities />}
      {adminTabValue === "statistics" && <Statistics />}
      {adminTabValue === "services & charge" && <Permission name={name} />}
    </Maincontent>
  );
}

export default AdminProfile;

// {/* <Profile /> */}
// {/* <Statistics /> */}
// {/* <Activities /> */}
// {/* <Permission /> */}

//  <div className="w-full relative bg-cover breadcurm h-auto ">
//   <div className="px-5 py-4 w-full block md:flex justify-between">
//     <div className="w-full">
//       <div className="flex gap-x-4">
//         <button type="button" className="button">
//           Login
//         </button>
//         <button type="button" className="button">
//           Inactivate
//         </button>
//         <button type="button" className="button">
//           Delete
//         </button>
//       </div>
//       <div className="align-bottom relative md:absolute bottom-0 md:mt-0 mt-5 md:bottom-5">
//         <h4 className="text-[--bg-white] text-font18 font-medium mb-0">
//           {adminProfileData?.data?.name}
//         </h4>
//         <label className="text-[--bg-white] text-font13 font-normal">
//           {adminProfileData?.data?.email}
//         </label>
//       </div>
//     </div>
//     <div className="w-full justify-end hidden md:flex">
//       <div className="z-[1] max-w-[140px] h-[140px] w-full p-1 bg-[--bg-white] shadow-2xl rounded-md">
//         <Image
//           src={adminProfileData?.data?.profile_image}
//           width={3000}
//           height={0}
//           quality={100}
//           alt="profile_image"
//           className="bg-cover max-w-[130px] h-[130px]"
//         />
//       </div>
//     </div>
//   </div>
// </div>
//  <div className="w-full bg-[--background] border-b border-[--border] flex justify-between py-3 md:py-6 px-4 ">
//   <div className="w-full overflow-auto horizontal-scroll ">
//     <ul className="gap-3 flex mb-1">
//       {adminTab.map((item, index) => (
//         <li key={index}>
//           <button
//             type="button"
//             className={`Profile-btn whitespace-nowrap ${
//               adminTabValue === item.adminValue &&
//               "!bg-[--green] !text-[--white]"
//             }`}
//             onClick={() => setAdminTabValue(item.adminValue)}
//           >
//             {item.label}
//           </button>
//         </li>
//       ))}
//       {/* <li>
//         <button type="button" className="Profile-btn">
//           Profile
//         </button>
//       </li>
//       <li>
//         <button type="button" className="Profile-btn">
//           Activities
//         </button>
//       </li>
//       <li>
//         <button type="button" className="Profile-btn">
//           Statistics
//         </button>
//       </li>

//       <li>
//         <button
//           type="button"
//           className="Profile-btn !w-full whitespace-nowrap"
//         >
//           Service & Charge
//         </button>
//       </li> *
//     </ul>
//   </div>
// </div>
