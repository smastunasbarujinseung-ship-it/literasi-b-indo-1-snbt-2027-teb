import React from 'react';

interface AppFooterProps {
  motivation: string;
  dark?: boolean;
}

export const AppFooter: React.FC<AppFooterProps> = ({ motivation, dark = false }) => {
  return (
    <footer
      className={`border-t py-4 px-4 sm:px-6 lg:px-8 ${
        dark
          ? 'bg-[#071022] border-white/10 text-slate-300'
          : 'bg-white border-[#DCE5F2] text-[#475569]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className={`text-xs sm:text-[13px] font-medium ${dark ? 'text-[#E2E8F0]' : 'text-[#0F172A]'}`}>
          “{motivation}”
        </p>
        <p className="text-[11px] whitespace-nowrap shrink-0 opacity-80">
          Mister Jonas · Persiapan SNBT 2027
        </p>
      </div>
    </footer>
  );
};
