/**
 * Lending Partners page (/lending-partners): Addendum 2 §4, word for word.
 * Thirty lenders across four groups. Finient confirms the final list before
 * launch (B11): any name it does not confirm is removed. The "30+" counter
 * (stats.ts; confirmed in the client's key facts, 9 Dec 2026) must stay
 * consistent with the names shown: at least 30.
 *
 * Names as text only: no logos until Finient sends each lender's written
 * permission (PRF-05). Grievance redressal links are added beside each name
 * once Finient supplies the URLs.
 */
export const LENDING_PARTNERS = {
  h1: "Banks and NBFCs we work with",
  intro:
    "We work with public sector banks, private banks, NBFCs and housing finance companies across India. The right lender depends on your size, sector, collateral and how fast you need the money, so we shortlist the ones that fit rather than send your file everywhere.",
  disclaimer:
    "Finient Growth Advisory LLP acts as a loan facilitator. Sanction, interest rate and terms are decided solely by the lender.",
  groups: [
    {
      title: "Public sector banks",
      lenders: [
        "State Bank of India",
        "Bank of Baroda",
        "Punjab National Bank",
        "Canara Bank",
        "Union Bank of India",
        "Bank of India",
        "Indian Bank",
        "Bank of Maharashtra",
      ],
    },
    {
      title: "Private and small finance banks",
      lenders: [
        "HDFC Bank",
        "ICICI Bank",
        "Axis Bank",
        "Kotak Mahindra Bank",
        "IndusInd Bank",
        "Yes Bank",
        "IDFC FIRST Bank",
        "Federal Bank",
        "RBL Bank",
        "AU Small Finance Bank",
      ],
    },
    {
      title: "NBFCs",
      lenders: [
        "Bajaj Finance",
        "Tata Capital",
        "Aditya Birla Capital",
        "L&T Finance",
        "Poonawalla Fincorp",
        "Cholamandalam Investment and Finance Company",
        "Shriram Finance",
        "IIFL Finance",
      ],
    },
    {
      title: "Housing finance companies",
      lenders: ["LIC Housing Finance", "PNB Housing Finance", "Bajaj Housing Finance", "ICICI Home Finance"],
    },
  ],
} as const;

/** Total names shown; the "30+" counter must not exceed it (Addendum 2 dev note). */
export const LENDER_NAME_COUNT = LENDING_PARTNERS.groups.reduce((n, g) => n + g.lenders.length, 0);
