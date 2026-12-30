"use client";

import { useEnquiry } from "./EnquiryProvider";

type Props = { value: string; className: string };

export default function ChoosePackageButton({ value, className }: Props) {
  const { setDays } = useEnquiry();

  function choose() {
    setDays(value);
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <button type="button" className={`btn ${className}`} onClick={choose}>
      Choose this package
    </button>
  );
}
