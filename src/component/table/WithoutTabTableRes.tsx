import React from "react";

function WithoutTabTableRes({
  children,
  WithoutTabTableClass,
}: {
  children: React.ReactNode;
  WithoutTabTableClass?: string;
}) {
  return (
    <div className="w-full h-full">
      <div
        className={`relative h-[calc(100%-100px)] md:h-[calc(100%-107px)] overflow-auto horizontal-scroll whitespace-nowrap ${WithoutTabTableClass}`}
      >
        {children}
      </div>
    </div>
  );
}

export default WithoutTabTableRes;
