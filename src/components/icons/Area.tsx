import { Outline, type IconProps } from "./Icon";

export const AreaIcon = (props: IconProps) => (
  <Outline {...props}>
    <path d="M11.25,2.75h2c1.105,0,2,.895,2,2v2" />
    <path d="M6.75,15.25h-2c-1.105,0-2-.895-2-2v-2" />
    <path d="M2.75,6.75v-2c0-1.105,.895-2,2-2h2" />
    <path d="M15.25,11.25v2c0,1.105-.895,2-2,2h-2" />
  </Outline>
);
