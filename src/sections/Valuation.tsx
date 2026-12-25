import { OfficeInfo } from "../components/OfficeInfo";
import { Eyebrow, Waterline } from "../components/ui";
import { ValuationForm } from "../components/ValuationForm";

export function Valuation() {
  return (
    <section data-section="09" className="section-y relative bg-blush">
      <Waterline />
      <div className="wrap">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-14 desk:gap-24">
          <div className="flex shrink-0 flex-col gap-8 lg:w-[380px] desk:w-[460px]">
            <Eyebrow numeral="VII.">Selling your home</Eyebrow>
            <h2 className="display-2">Request a free valuation in Lisbon or Cascais</h2>
            <p className="text-lead text-muted">An advisor visits within 48 hours and sends a written valuation with recent sales on your street. No obligation to list with us.</p>
            <OfficeInfo />
          </div>
          <div className="min-w-0 flex-1">
            <ValuationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
