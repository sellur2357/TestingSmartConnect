import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 4.75C4 4.75 4 3 6 3C8 3 16 3 18 3C20 3 20 4.75 20 4.75V12.25C20 12.25 20 21 12 21C4 21 4 12.25 4 12.25V4.75Z" fill="#0053A0"/>
      <path d="M6.5 8.5C8.5 12.5 9.5 10.5 11.5 16.5" stroke="white" strokeWidth="1.5"/>
      <path d="M11.5 16.5C13.5 10.5 14.5 12.5 16.5 8.5" stroke="white" strokeWidth="1.5"/>
      <path d="M9.5 12.5C10.5 15.5 12.5 14.5 13.5 16.5" stroke="white" strokeWidth="1"/>
    </svg>
  ),
};
