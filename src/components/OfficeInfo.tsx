import type { ReactNode } from "react";
import { agency } from "../data/agency";
import { ClockIcon, EnvelopeIcon, PhoneIcon, PinIcon } from "./icons";

const Row = ({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) => (
  <div className="flex items-center gap-4 border-t-2 border-wine/20 py-4">
    <span className="text-wine">{icon}</span>
    <dt className="w-[60px] shrink-0 text-tiny caps text-muted sm:w-20">{label}</dt>
    <dd className="min-w-0 font-medium">{children}</dd>
  </div>
);

export const OfficeInfo = () => (
  <dl>
    <Row icon={<PinIcon size={20} />} label="Office">
      {agency.address}
    </Row>
    <Row icon={<PhoneIcon size={20} />} label="Phone">
      <a href={agency.phoneHref} className="block underline-offset-4 hover:underline">
        {agency.phone}
      </a>
    </Row>
    <Row icon={<EnvelopeIcon size={20} />} label="Email">
      <a href={agency.emailHref} className="block underline-offset-4 hover:underline">
        {agency.email}
      </a>
    </Row>
    <Row icon={<ClockIcon size={20} />} label="Hours">
      {agency.hours}
    </Row>
  </dl>
);
