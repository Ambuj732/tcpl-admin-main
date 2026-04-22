import React, { ReactNode } from "react";

interface MaincontentProps {
  children: ReactNode;
}

function Maincontent({ children }: MaincontentProps) {
  return (
    <div className="w-full p-2 h-[calc(100%-65px)] md:h-[calc(100%-85px)]  overflow-hidden relative">
      <div className="w-full border border-[--border] rounded shadow-lg bg-[--bg-white] h-full relative overflow-hidden">
        {children}
      </div>
    </div>
  );
}

export default Maincontent;
