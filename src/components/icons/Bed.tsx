import { Outline, type IconProps } from "./Icon";

export const BedIcon = (props: IconProps) => (
  <Outline {...props}>
    <path d="M8.75,12.25V6.75h5.5c1.105,0,2,.895,2,2v3.5" />
    <circle cx="5.25" cy="8.75" r="1" fill="currentColor" />
    <path d="M1.75 3.25v11.5" />
    <path d="M1.75 12.25h14.5v2.5" />
  </Outline>
);
