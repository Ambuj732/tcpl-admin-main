import React, { useState } from "react";

function Checkboxs({
  lbl,
  remember,
  setRemember,
}: {
  lbl: string;
  remember: boolean;
  setRemember: any;
}) {
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        id="ingredient1"
        onChange={() => setRemember(!remember)}
        checked={remember}
        className="w-[13px] h-[13px] text-[--green] border border-[--checkbox] focus:ring-[--green] accent-[--green] rounded-none"
      />
      <label
        htmlFor="ingredient1"
        className="text-font14 font-normal text-[--text-color] ml-2"
      >
        {lbl}
      </label>
    </div>
  );
}

export default Checkboxs;
