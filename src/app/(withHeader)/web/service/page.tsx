"use client";
import ServicesCard from "@/component/ServicesCard";
import React, { useState } from "react";
import Breadcurm from "@/component/Breadcurm";
import Maincontent from "@/app/maincontent";
import Tabs from "@/component/Tabs";
import Servicegroup from "./@servicegroup/page";
import ServiceGroupModel from "./@servicegroup/ServiceGroupModel";
import ServiceTable from "./(service)/sevicetable/ServiceTable";
import UpdateServiceGroup from "./@servicegroup/UpdateServiceGroup";

const tab = [
  { id: 1, tb: "Service", setvalue: "service" },
  { id: 2, tb: "Service group", setvalue: "service group" },
];

function Services() {
  const [aboutTab, setAboutTab] = useState("service");
  const [tableSearch, setTableSearch] = useState("");
  const [serviceGroupModel, setServiceGroupModel] = useState(false);
  const [updateServiceGroup, setUpdateServiceGroup] = useState(false);
  const [updateServiceGroupItem, setUpdateServiceGroupItem] = useState(false);
  const [updateServiceGroupId, setUpdateServiceGroupId] = useState(false);
  const [page_size, setPage_size] = useState(20);
  const [optionSelect, setOptionSelect] = useState("select...");

  return (
    <>
      {serviceGroupModel && (
        <ServiceGroupModel
          model={serviceGroupModel}
          setModel={setServiceGroupModel}
        />
      )}
      {updateServiceGroup && (
        <UpdateServiceGroup
          model={updateServiceGroup}
          setModel={setUpdateServiceGroup}
          serviceGroupItem={updateServiceGroupItem}
          setServiceGroupItem={setUpdateServiceGroupItem}
          serviceGroupId={updateServiceGroupId}
        />
      )}
      <Maincontent>
        <Breadcurm
          title="Service"
          previewbtn="preview"
          mainlink="Web /"
          thirdlink={`${aboutTab}`}
          addbtn={`${aboutTab === "service group" ? "+ add" : ""}`}
          urlbtn={`${aboutTab === "service" ? "+ add" : ""}`}
          url="/web/service/addservices"
          handleTabClick={
            aboutTab === "service group"
              ? () => setServiceGroupModel(!serviceGroupModel)
              : ""
          }
        />
        <Tabs
          setAboutTab={setAboutTab}
          aboutTab={aboutTab}
          array={tab}
          setPage_size={setPage_size}
          setOptionSelect={setOptionSelect}
          setTableSearch={setTableSearch}
        />

        {aboutTab === "service" && <ServiceTable />}
        {aboutTab === "service group" && (
          <Servicegroup
            page_size={page_size}
            setPage_size={setPage_size}
            optionSelect={optionSelect}
            setOptionSelect={setOptionSelect}
            updateServiceGroup={updateServiceGroup}
            setUpdateServiceGroup={setUpdateServiceGroup}
            setServiceGroupItem={setUpdateServiceGroupItem}
            updateServiceGroupId={updateServiceGroupId}
            setServiceGroupId={setUpdateServiceGroupId}
            setTableSearch={setTableSearch}
            tableSearch={tableSearch}
          />
        )}
      </Maincontent>
    </>
  );
}

export default Services;
