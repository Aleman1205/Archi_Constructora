import CompanyProfileSectionRenderer from "./components/CompanyProfileSectionRenderer";

export default function CompanyProfilePage({ sections }) {
  return (
    <main className="site-shell">
      {sections.map((section) => (
        <CompanyProfileSectionRenderer key={section.id} section={section} />
      ))}
    </main>
  );
}
