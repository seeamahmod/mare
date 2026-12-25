/** 2026 tables for homes in mainland Portugal: IMT Code, article 17, checked in December 2026. */
type Band = { upTo: number; rate: number };

const mainHomeBands: Band[] = [
  { upTo: 106346, rate: 0 },
  { upTo: 145470, rate: 0.02 },
  { upTo: 198347, rate: 0.05 },
  { upTo: 330539, rate: 0.07 },
  { upTo: 660982, rate: 0.08 },
];
const otherHomeBands: Band[] = [
  { upTo: 106346, rate: 0.01 },
  { upTo: 145470, rate: 0.02 },
  { upTo: 198347, rate: 0.05 },
  { upTo: 330539, rate: 0.07 },
  { upTo: 633931, rate: 0.08 },
];

const singleRateLimit = 1150853;
const singleRate = 0.06;
const topRate = 0.075;
const stampDutyRate = 0.008;
const mortgageDutyRate = 0.006;

export type PurchaseInput = { price: number; mortgage: number; resident: boolean; mainHome: boolean };

export function residentImt(price: number, mainHome: boolean) {
  const bands = mainHome ? mainHomeBands : otherHomeBands;
  if (price > singleRateLimit) return price * topRate;
  if (price > bands[bands.length - 1].upTo) return price * singleRate;
  let tax = 0;
  let from = 0;
  for (const band of bands) {
    if (price <= from) break;
    tax += (Math.min(price, band.upTo) - from) * band.rate;
    from = band.upTo;
  }
  return tax;
}

export function purchaseCosts({ price, mortgage, resident, mainHome }: PurchaseInput) {
  const imtAsResident = residentImt(price, mainHome);
  const imt = resident ? imtAsResident : price * topRate;
  const stampDuty = price * stampDutyRate;
  const mortgageDuty = mortgage * mortgageDutyRate;
  const taxes = imt + stampDuty + mortgageDuty;
  return { imt, stampDuty, mortgageDuty, taxes, total: price + taxes, possibleRefund: resident ? 0 : imt - imtAsResident };
}
