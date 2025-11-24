import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import singleScan from '@/assets/singlescan.png';
import multipleScans from '@/assets/multiplescans.png';

/* ----------------------------- Desktop / Tablet ----------------------------- */
const TraditionalVsEOSDesktop = () => {
  return (
    <div className="hidden lg:block bg-[#EFF2F5]  relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[#000000] font-bold text-5xl mb-6 pt-10">
            The Problem with Isolated{' '}
            <span className="text-red-500">Traditional Scans</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-16 items-start relative max-w-6xl mx-auto">
          {/* LEFT: Traditional */}
          <div className="text-center">
            <p className="text-3xl mb-6">
              <span className="font-bold text-red-500">Traditional scans</span> <br />
              Look <span className="text-red-500">where</span> it hurts
            </p>
            <img
              src={multipleScans}
              alt="Multiple traditional scans"
              className="w-[500px] mx-auto rounded-xl"
              loading="lazy"
            />
          </div>

          {/* RIGHT: EOS */}
          <div className="text-center">
            <p className="text-3xl mb-6">
              <span className="font-bold text-primary">EOS Full Body 3D Scan</span> <br />
              Shows <span className="text-[#2299BA]">why</span> it hurts
            </p>
            <img
              src={singleScan}
              alt="EOS full body scan"
              className="w-[500px] mx-auto rounded-xl"
              loading="lazy"
            />
          </div>

          {/* Divider */}
          <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-slate-300 via-slate-500 to-slate-300" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center bg-black text-white font-bold rounded-full shadow-lg">
            VS
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------- Mobile --------------------------------- */
const TraditionalVsEOSMobile = () => {
  return (
    <div className="block lg:hidden bg-[#EFF2F5] pt-12 relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-[#000000] font-bold text-3xl mb-4">
          The Problem with Isolated{' '}
          <span className="text-red-500">Traditional Scans</span>
        </h2>

        {/* Traditional scans */}
        <div className="mt-6 mb-10 -mt-[10px]">
  <p className="text-xl mb-2">
    They look <span className="text-red-500">where</span> it hurts
  </p>
  <img
    src={multipleScans}
    alt="Multiple traditional scans"
    className="w-[300px] mx-auto rounded-xl"
    loading="lazy"
  />
</div>


        {/* VS divider */}
        <div className="relative my-8">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-slate-300 via-slate-500 to-slate-300" />
          <div className="relative mx-auto w-10 h-10 flex items-center justify-center rounded-full bg-black text-white font-bold shadow-lg">
            VS
          </div>
        </div>

        {/* EOS Scan */}
        <div className="mb-8">
          <p className="text-xl mb-2">
            <span className="font-bold text-primary text-2xl">EOS Full Body 3D Scan</span> <br />
            Shows <span className="text-[#2299BA]">why</span> it hurts
          </p>
          <img
            src={singleScan}
            alt="One comprehensive EOS scan"
            className="w-[300px] mx-auto rounded-xl"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

/* --------------------------- Combined Component ---------------------------- */
const TraditionalVsEOSSection = () => {
  return (
    <>
      <TraditionalVsEOSMobile />
      <TraditionalVsEOSDesktop />
    </>
  );
};

export default TraditionalVsEOSSection;
