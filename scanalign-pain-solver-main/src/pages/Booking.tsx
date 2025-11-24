import React, { useEffect } from "react";

const Booking = () => {
  useEffect(() => {
    // Load iClosed widget script
    const script = document.createElement("script");
    script.src = "https://app.iclosed.io/assets/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      // Cleanup script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);
  
  return (
    <div className="min-h-screen w-full">
      <div 
        className="iclosed-widget" 
        data-url="https://app.iclosed.io/e/ScanAlign/scanalign1" 
        title="ScanAlign Video Assessment - Google Meet" 
        style={{
          width: "100%",
          height: "620px"
        }} 
      />
    </div>
  );
};

export default Booking;