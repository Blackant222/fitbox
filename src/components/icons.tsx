import type { SVGProps } from "react";

export function FitBoxLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1.2em"
      height="1.2em"
      {...props}
    >
      <path
        fill="currentColor"
        d="M232 56v144a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16V56a16 16 0 0 1 16-16h176a16 16 0 0 1 16 16Zm-72 16H96a8 8 0 0 0-8 8v80a8 8 0 0 0 16 0v-32h48v32a8 8 0 0 0 16 0V80a8 8 0 0 0-8-8Zm-8 32h-32v-16h32Z"
      />
    </svg>
  );
}
