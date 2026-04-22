"use client";
import React, { useState } from "react";
import Maincontent from "@/app/maincontent";
import Tabs from "@/component/Tabs";
import Bannermodel from "./(banner)/bannermodel";
import Partner from "./(partner)/partner";
import Testimonial from "./(testimonial)/testimonial";
import BannerTable from "./(banner)/BannerTable";
import Sorting from "@/component/sorting/shorting";
import Breadcurm from "@/component/Breadcurm";
import UpdaetBanner from "./(banner)/UpdateBanner";
import PartnerModel from "./(partner)/PartnerModel";
import UpdaetPartner from "./(partner)/UpdatePartner";
import TestimonialModel from "./(testimonial)/TestimonialModel";
import UpdateTestimonial from "./(testimonial)/UpdateTestimonial";
import Youtube from "./(youtube)/youtube";
import YoutubeModel from "./(youtube)/youtubeform";
import UpdateYouTube from "./(youtube)/UpdateYouTube";
import Newsletter from "./(newsletter)/Newsletter";

const tab = [
  { id: 1, tb: "Banner", setvalue: "banner" },
  { id: 2, tb: "Partners", setvalue: "partners" },
  { id: 3, tb: "YouTube", setvalue: "youtube" },
  { id: 4, tb: "testimonials", setvalue: "testimonials" },
  { id: 5, tb: "Newsletter", setvalue: "newsletter" },
];
function Home() {
  const [aboutTab, setAboutTab] = useState("banner");
  const [tableSearch, setTableSearch] = useState("");
  const [page_size, setPage_size] = useState(20);
  const [optionSelect, setOptionSelect] = useState("select...");
  const [bannerModel, setBannerModel] = useState(false);
  const [updateBanner, setUpdateBanner] = useState(false);
  const [bannerId, setBannerId] = useState(0);
  const [bannerItem, setBannerItem] = useState({});
  const [partnerModel, setPartnerModel] = useState(false);
  const [updatePartner, setUpdatePartner] = useState(false);
  const [partnerId, setPartnerId] = useState(0);
  const [partnerItem, setPartnerItem] = useState({});
  const [testimonialModel, setTestimonialModel] = useState(false);
  const [updateTestimonial, setUpdateTestimonial] = useState(false);
  const [testimonialId, setTestimonialId] = useState(0);
  const [testimonialItem, setTestimonialItem] = useState({});
  const [youTubeModel, setYouTubeModel] = useState(false);
  const [updateYouTube, setUpdateYouTube] = useState(false);
  const [youTubeId, setYouTubeId] = useState(0);
  const [youTubeItem, setYouTubeItem] = useState({});

  const handleTabClick = () => {
    switch (aboutTab) {
      case "banner":
        setBannerModel(!bannerModel);
        break;
      case "partners":
        setPartnerModel(!partnerModel);
        break;
      case "youtube":
        setYouTubeModel(!youTubeModel);
        break;
      case "testimonials":
        setTestimonialModel(!testimonialModel);
        break;
      default:
        break;
    }
  };

  return (
    <Maincontent>
      <Breadcurm
        title="home page"
        mainlink="web / home page /"
        thirdlink={`${aboutTab}`}
        addbtn={`${aboutTab !== "newsletter" ? "+ add" : ""}`}
        handleTabClick={handleTabClick}
      />
      <Tabs
        setAboutTab={setAboutTab}
        aboutTab={aboutTab}
        array={tab}
        setPage_size={setPage_size}
        setOptionSelect={setOptionSelect}
        setTableSearch={setTableSearch}
      />
      {/* <Filter addbtn="add" setModel={setModel} model={model} /> */}
      <Sorting
        page_size={page_size}
        setPage_size={setPage_size}
        setOptionSelect={setOptionSelect}
        optionSelect={optionSelect}
        setTableSearch={setTableSearch}
        tableSearch={tableSearch}
      />
      <Bannermodel setModel={setBannerModel} model={bannerModel} />
      <PartnerModel setModel={setPartnerModel} model={partnerModel} />
      <YoutubeModel setModel={setYouTubeModel} model={youTubeModel} />
      <TestimonialModel
        setModel={setTestimonialModel}
        model={testimonialModel}
      />
      <UpdaetBanner
        setModel={setUpdateBanner}
        model={updateBanner}
        bannerId={bannerId}
        bannerItem={bannerItem}
        setBannerItem={setBannerItem}
      />
      <UpdaetPartner
        setModel={setUpdatePartner}
        model={updatePartner}
        partnerId={partnerId}
        partnerItem={partnerItem}
        setPartnerItem={setPartnerItem}
      />{" "}
      <UpdateYouTube
        setModel={setUpdateYouTube}
        model={updateYouTube}
        youTubeId={youTubeId}
        youTubeItem={youTubeItem}
        setYouTubeItem={setYouTubeItem}
      />
      <UpdateTestimonial
        setModel={setUpdateTestimonial}
        model={updateTestimonial}
        testimonialId={testimonialId}
        testimonialItem={testimonialItem}
        setTestimonialItem={setTestimonialItem}
      />
      {aboutTab === "banner" && (
        <BannerTable
          page_size={page_size}
          updateBanner={updateBanner}
          setUpdateBanner={setUpdateBanner}
          bannerId={bannerId}
          setBannerId={setBannerId}
          setBannerItem={setBannerItem}
          tableSearch={tableSearch}
        />
      )}
      {aboutTab === "partners" && (
        <Partner
          page_size={page_size}
          updatePartner={updatePartner}
          setUpdatePartener={setUpdatePartner}
          partnerId={partnerId}
          setPartnerId={setPartnerId}
          setPartnerItem={setPartnerItem}
          tableSearch={tableSearch}
        />
      )}
      {aboutTab === "youtube" && (
        <Youtube
          page_size={page_size}
          updateYouTube={updateYouTube}
          setUpdateYouTube={setUpdateYouTube}
          youTubeId={youTubeId}
          setYouTubeId={setYouTubeId}
          setYouTubeItem={setYouTubeItem}
          tableSearch={tableSearch}
        />
      )}
      {aboutTab === "testimonials" && (
        <Testimonial
          page_size={page_size}
          updateTestimonial={updateTestimonial}
          setUpdateTestimonial={setUpdateTestimonial}
          testimonialId={testimonialId}
          setTestimonialId={setTestimonialId}
          setTestimonialItem={setTestimonialItem}
          tableSearch={tableSearch}
        />
      )}
      {aboutTab === "newsletter" && (
        <Newsletter
          page_size={page_size}
          updateTestimonial={updateTestimonial}
          setUpdateTestimonial={setUpdateTestimonial}
          setTestimonialId={setTestimonialId}
          setTestimonialItem={setTestimonialItem}
          tableSearch={tableSearch}
        />
      )}
    </Maincontent>
  );
}

export default Home;

// "use client";
// import React, { useState } from "react";
// import Maincontent from "@/app/maincontent";
// import Tabs from "@/component/Tabs";
// import Bannermodel from "./(banner)/bannermodel";
// import Partner from "./(partner)/partner";
// import Testimonial from "./(testimonial)/testimonial";
// import BannerTable from "./(banner)/BannerTable";
// import Sorting from "@/component/sorting/shorting";
// import Breadcurm from "@/component/Breadcurm";
// import UpdaetBanner from "./(banner)/UpdateBanner";
// import PartnerModel from "./(partner)/PartnerModel";
// import UpdaetPartner from "./(partner)/UpdatePartner";
// import TestimonialModel from "./(testimonial)/TestimonialModel";
// import UpdateTestimonial from "./(testimonial)/UpdateTestimonial";
// import Youtube from "./(youtube)/youtube";
// import YoutubeModel from "./(youtube)/youtubeform";
// import UpdateYouTube from "./(youtube)/UpdateYouTube";
// import Newsletter from "./(newsletter)/Newsletter";

// const tabOptions = [
//   { id: 1, key: "banner", label: "Banner" },
//   { id: 2, key: "partners", label: "Partners" },
//   { id: 3, key: "youtube", label: "YouTube" },
//   { id: 4, key: "testimonials", label: "Testimonials" },
//   { id: 5, key: "newsletter", label: "Newsletter" },
// ];

// function Home() {
//   const [activeTab, setActiveTab] = useState("banner");
//   const [tableSearch, setTableSearch] = useState("");
//   const [pageSize, setPageSize] = useState(20);
//   const [optionSelect, setOptionSelect] = useState("select...");

//   const [modalState, setModalState] = useState({
//     banner: { isOpen: false, isUpdate: false, itemId: 0, itemData: {} },
//     partners: { isOpen: false, isUpdate: false, itemId: 0, itemData: {} },
//     youtube: { isOpen: false, isUpdate: false, itemId: 0, itemData: {} },
//     testimonials: { isOpen: false, isUpdate: false, itemId: 0, itemData: {} },
//   });

//   const handleTabClick = () => {
//     if (activeTab !== "newsletter") {
//       setModalState((prev) => ({
//         ...prev,
//         [activeTab]: { ...prev[activeTab], isOpen: !prev[activeTab].isOpen },
//       }));
//     }
//   };

//   const currentTabConfig = tabOptions.find((tab) => tab.key === activeTab);

//   return (
//     <Maincontent>
//       <Breadcurm
//         title="Home Page"
//         mainlink="web / home page /"
//         thirdlink={currentTabConfig.label}
//         addbtn={activeTab !== "newsletter" ? "+ add" : ""}
//         handleTabClick={handleTabClick}
//       />
//       <Tabs
//         setAboutTab={setActiveTab}
//         aboutTab={activeTab}
//         array={tabOptions.map(({ key, label }) => ({
//           id: key,
//           tb: label,
//           setvalue: key,
//         }))}
//         setPage_size={setPageSize}
//         setOptionSelect={setOptionSelect}
//         setTableSearch={setTableSearch}
//       />
//       <Sorting
//         page_size={pageSize}
//         setPage_size={setPageSize}
//         setOptionSelect={setOptionSelect}
//         optionSelect={optionSelect}
//         setTableSearch={setTableSearch}
//         tableSearch={tableSearch}
//       />

//       {/* Modals */}
//       <Bannermodel
//         setModel={(value) =>
//           setModalState((prev) => ({
//             ...prev,
//             banner: { ...prev.banner, isOpen: value },
//           }))
//         }
//         model={modalState.banner.isOpen}
//       />
//       <PartnerModel
//         setModel={(value) =>
//           setModalState((prev) => ({
//             ...prev,
//             partners: { ...prev.partners, isOpen: value },
//           }))
//         }
//         model={modalState.partners.isOpen}
//       />
//       <YoutubeModel
//         setModel={(value) =>
//           setModalState((prev) => ({
//             ...prev,
//             youtube: { ...prev.youtube, isOpen: value },
//           }))
//         }
//         model={modalState.youtube.isOpen}
//       />
//       <TestimonialModel
//         setModel={(value) =>
//           setModalState((prev) => ({
//             ...prev,
//             testimonials: { ...prev.testimonials, isOpen: value },
//           }))
//         }
//         model={modalState.testimonials.isOpen}
//       />

//       {/* Update Components */}
//       <UpdaetBanner
//         setModel={(value) =>
//           setModalState((prev) => ({
//             ...prev,
//             banner: { ...prev.banner, isUpdate: value },
//           }))
//         }
//         model={modalState.banner.isUpdate}
//         bannerId={modalState.banner.itemId}
//         bannerItem={modalState.banner.itemData}
//         setBannerItem={(data) =>
//           setModalState((prev) => ({
//             ...prev,
//             banner: { ...prev.banner, itemData: data },
//           }))
//         }
//       />
//       <UpdaetPartner
//         setModel={(value) =>
//           setModalState((prev) => ({
//             ...prev,
//             partners: { ...prev.partners, isUpdate: value },
//           }))
//         }
//         model={modalState.partners.isUpdate}
//         partnerId={modalState.partners.itemId}
//         partnerItem={modalState.partners.itemData}
//         setPartnerItem={(data) =>
//           setModalState((prev) => ({
//             ...prev,
//             partners: { ...prev.partners, itemData: data },
//           }))
//         }
//       />
//       <UpdateYouTube
//         setModel={(value) =>
//           setModalState((prev) => ({
//             ...prev,
//             youtube: { ...prev.youtube, isUpdate: value },
//           }))
//         }
//         model={modalState.youtube.isUpdate}
//         youTubeId={modalState.youtube.itemId}
//         youTubeItem={modalState.youtube.itemData}
//         setYouTubeItem={(data) =>
//           setModalState((prev) => ({
//             ...prev,
//             youtube: { ...prev.youtube, itemData: data },
//           }))
//         }
//       />
//       <UpdateTestimonial
//         setModel={(value) =>
//           setModalState((prev) => ({
//             ...prev,
//             testimonials: { ...prev.testimonials, isUpdate: value },
//           }))
//         }
//         model={modalState.testimonials.isUpdate}
//         testimonialId={modalState.testimonials.itemId}
//         testimonialItem={modalState.testimonials.itemData}
//         setTestimonialItem={(data) =>
//           setModalState((prev) => ({
//             ...prev,
//             testimonials: { ...prev.testimonials, itemData: data },
//           }))
//         }
//       />

//       {/* Content Display */}
//       {activeTab === "banner" && (
//         <BannerTable
//           page_size={pageSize}
//           updateBanner={modalState.banner.isUpdate}
//           setUpdateBanner={(value) =>
//             setModalState((prev) => ({
//               ...prev,
//               banner: { ...prev.banner, isUpdate: value },
//             }))
//           }
//           setBannerId={(id) =>
//             setModalState((prev) => ({
//               ...prev,
//               banner: { ...prev.banner, itemId: id },
//             }))
//           }
//           setBannerItem={(data) =>
//             setModalState((prev) => ({
//               ...prev,
//               banner: { ...prev.banner, itemData: data },
//             }))
//           }
//           tableSearch={tableSearch}
//         />
//       )}
//       {activeTab === "partners" && (
//         <Partner
//           page_size={pageSize}
//           updatePartner={modalState.partners.isUpdate}
//           setUpdatePartener={(value) =>
//             setModalState((prev) => ({
//               ...prev,
//               partners: { ...prev.partners, isUpdate: value },
//             }))
//           }
//           setPartnerId={(id) =>
//             setModalState((prev) => ({
//               ...prev,
//               partners: { ...prev.partners, itemId: id },
//             }))
//           }
//           setPartnerItem={(data) =>
//             setModalState((prev) => ({
//               ...prev,
//               partners: { ...prev.partners, itemData: data },
//             }))
//           }
//           tableSearch={tableSearch}
//         />
//       )}
//       {activeTab === "youtube" && (
//         <Youtube
//           page_size={pageSize}
//           updateYouTube={modalState.youtube.isUpdate}
//           setUpdateYouTube={(value) =>
//             setModalState((prev) => ({
//               ...prev,
//               youtube: { ...prev.youtube, isUpdate: value },
//             }))
//           }
//           setYouTubeId={(id) =>
//             setModalState((prev) => ({
//               ...prev,
//               youtube: { ...prev.youtube, itemId: id },
//             }))
//           }
//           setYouTubeItem={(data) =>
//             setModalState((prev) => ({
//               ...prev,
//               youtube: { ...prev.youtube, itemData: data },
//             }))
//           }
//           tableSearch={tableSearch}
//         />
//       )}
//       {activeTab === "testimonials" && (
//         <Testimonial
//           page_size={pageSize}
//           updateTestimonial={modalState.testimonials.isUpdate}
//           setUpdateTestimonial={(value) =>
//             setModalState((prev) => ({
//               ...prev,
//               testimonials: { ...prev.testimonials, isUpdate: value },
//             }))
//           }
//           setTestimonialId={(id) =>
//             setModalState((prev) => ({
//               ...prev,
//               testimonials: { ...prev.testimonials, itemId: id },
//             }))
//           }
//           setTestimonialItem={(data) =>
//             setModalState((prev) => ({
//               ...prev,
//               testimonials: { ...prev.testimonials, itemData: data },
//             }))
//           }
//           tableSearch={tableSearch}
//         />
//       )}
//       {activeTab === "newsletter" && (
//         <Newsletter page_size={pageSize} tableSearch={tableSearch} />
//       )}
//     </Maincontent>
//   );
// }

// export default Home;
