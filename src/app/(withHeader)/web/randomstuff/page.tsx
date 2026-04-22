"use server";
import Maincontent from "@/app/maincontent";
import React from "react";
import ClientPageRandom from "./ClientPageRandom";
import { handelGetRandomstuff } from "@/component/aipcalls/Submit";

async function Page() {
  const fetchRandomstuff = await handelGetRandomstuff();
  return (
    <Maincontent>
      <ClientPageRandom getData={fetchRandomstuff} />
    </Maincontent>
  );
}

export default Page;
