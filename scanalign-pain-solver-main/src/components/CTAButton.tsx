import { Video } from "lucide-react"; // if you're using lucide, otherwise swap with FaVideo etc.

const CTAButton = () => {
  return (
    <a
      href="https://app.iclosed.io/e/ScanAlign/scanalign1"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-accent hover:bg-accent/90 
                 text-white font-semibold py-3 px-6 rounded-md shadow-lg hover:shadow-xl 
                 transition-all duration-300 hover:scale-[1.02]"
    >
      <span className="inline-flex items-center justify-center rounded-lg bg-white/20 p-2">
        <Video className="w-5 h-5 text-white" />
      </span>
      <span className="text-base">Free Video Consultation</span>
    </a>
  );
};

export default CTAButton;
