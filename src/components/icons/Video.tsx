import { Outline, type IconProps } from "./Icon";

export const VideoIcon = (props: IconProps) => (
  <Outline {...props}>
    <path d="M12.25,8l4.259-2.342c.333-.183,.741,.058,.741,.438v5.809c0,.38-.408,.621-.741,.438l-4.259-2.342" />
    <rect x="1.75" y="3.75" width="10.5" height="10.5" rx="2" />
    <circle cx="4.75" cy="6.75" r=".75" fill="currentColor" stroke="none" />
  </Outline>
);
