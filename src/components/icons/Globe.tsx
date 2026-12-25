import { Outline, type IconProps } from "./Icon";

export const GlobeIcon = (props: IconProps) => (
  <Outline {...props}>
    <ellipse cx="9" cy="9" rx="7.25" ry="3" />
    <ellipse cx="9" cy="9" rx="3" ry="7.25" />
    <circle cx="9" cy="9" r="7.25" />
  </Outline>
);
