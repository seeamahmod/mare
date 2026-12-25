import { Outline, type IconProps } from "./Icon";

export const ClockIcon = (props: IconProps) => (
  <Outline {...props}>
    <circle cx="9" cy="9" r="7.25" />
    <path d="M9 4.75V9l3.25 2.25" />
  </Outline>
);
