import Image from "next/image";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-linear-to-br from-[#071428] via-[#0b3a66] to-[#071a2b]">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 rounded-xl shadow-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md">
        <Image
          src="/auth-cover.png"
          width={400}
          height={250}
          alt="authentication cover image"
          className="w-full h-full object-cover hidden md:block"
        />

        <div className="flex justify-center p-8 bg-transparent text-white">
          {children}
        </div>
      </div>
    </main>
  );
};

export default layout;
