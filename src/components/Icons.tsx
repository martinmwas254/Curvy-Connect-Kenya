import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M19.5 12.572c-1.226 2.72-3.86 4.928-7.5 4.928s-6.274-2.208-7.5-4.928C4.5 12.572 2 15.542 2 18.5c0 2.485 2.015 4.5 4.5 4.5H17.5c2.485 0 4.5-2.015 4.5-4.5 0-2.958-2.5-5.928-2.5-5.928z" />
      <path d="M12 2C8.5 2 5.5 4.5 5.5 8.5c0 3.52 2.11 6.447 5.5 10.5 3.39-4.053 5.5-6.98 5.5-10.5C18.5 4.5 15.5 2 12 2z" />
    </svg>
  ),
};
