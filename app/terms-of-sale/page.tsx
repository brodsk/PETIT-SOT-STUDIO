import TermsOfSalePage, { generateMetadata as genMeta } from "../[locale]/terms-of-sale/page";
export const generateMetadata = () => genMeta({ params: Promise.resolve({ locale: "en" }) });
export default function Page() { return TermsOfSalePage({ params: Promise.resolve({ locale: "en" }) }); }
