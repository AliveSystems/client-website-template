// Site footer — replace [COMPANY_NAME], [COMPANY_PHONE], [SERVICE_AREA]
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 px-6 text-center text-sm">
      <p className="mb-2 font-semibold text-white">[COMPANY_NAME]</p>
      <p>[SERVICE_AREA] · [COMPANY_PHONE]</p>
      <p className="mt-4">© {new Date().getFullYear()} [COMPANY_NAME]. All rights reserved.</p>
    </footer>
  );
}
