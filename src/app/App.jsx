"use client";

import { useState } from "react";
import CompanyProfilePage from "../features/companyProfile/CompanyProfilePage";
import MenuOverlay from "../shared/components/MenuOverlay";
import SiteHeader from "../shared/components/SiteHeader";
import { profileNavigationItems, companyProfileSections } from "../content/companyProfileSections";
import { companyConfig } from "../content/companyConfig";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <SiteHeader companyName={companyConfig.companyName} onToggleMenu={() => setMenuOpen(true)} />
      <MenuOverlay items={profileNavigationItems} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <CompanyProfilePage sections={companyProfileSections} />
    </>
  );
}
