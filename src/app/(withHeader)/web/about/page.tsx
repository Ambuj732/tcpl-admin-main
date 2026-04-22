"use server";
import React from "react";
import Maincontent from "@/app/maincontent";
import { handelGetAboutUs } from "@/component/aipcalls/Submit";
import ClientPage from "./ClientPage";

async function About() {
  const fetchAboutUs = await handelGetAboutUs({
    geturl: "web_portal/aboutUs/",
  });
  return (
    <Maincontent>
      <ClientPage getData={fetchAboutUs} />
    </Maincontent>
  );
}

export default About;
