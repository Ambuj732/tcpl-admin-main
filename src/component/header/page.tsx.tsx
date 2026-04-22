"use server";
import React from "react";
import Header from "./Header";
import { handelGetAboutUs } from "../aipcalls/Submit";

async function ServerHeader() {
  return <div>{/* <Header getData={fetchHeader} /> */}</div>;
}

export default ServerHeader;
