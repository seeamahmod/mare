import { Outline, type IconProps } from "./Icon";

export const ArrowLeftIcon = (props: IconProps) => (
  <Outline {...props}>
    <path d="M2.75 9h12.5" />
    <path d="M7 13.25 2.75 9 7 4.75" />
  </Outline>
);
