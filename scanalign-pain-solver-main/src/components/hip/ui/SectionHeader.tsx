import * as React from "react";
import clsx from "clsx";

type SectionHeaderProps = {
  label?: string;
  title: React.ReactNode; // Accepts string or JSX (for line breaks)
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  labelClassName?: string;
};

const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  align = "left",
  className,
  titleClassName,
  labelClassName,
}) => {
  return (
    <div
      className={clsx(
        "space-y-3",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {label && (
        <p
          className={clsx(
            "text-sm sm:text-base font-semibold tracking-wide uppercase text-[#2299BA]",
            labelClassName
          )}
        >
          {label}
        </p>
      )}

      <h2
        className={clsx(
          "font-extrabold text-slate-900 leading-tight",
          "text-[34px] sm:text-[38px] lg:text-[44px]",
          titleClassName
        )}
      >
        {title}
      </h2>
    </div>
  );
};

export default SectionHeader;
