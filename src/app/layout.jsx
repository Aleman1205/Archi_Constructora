import "./globals.css";
import { companyConfig } from "../content/companyConfig";

export const metadata = {
  title: companyConfig.siteTitle,
  description: companyConfig.siteDescription,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
