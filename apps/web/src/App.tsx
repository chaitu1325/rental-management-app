import { appInfo } from "./app-info";

const sections = ["Properties", "People", "Leasing", "Operations", "Insights"];

export function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <span className="brand-mark" aria-hidden="true">
          R
        </span>
        <span className="brand-name">Rental Management</span>
        <span className="environment-label">Development</span>
      </header>

      <section className="welcome-panel" aria-labelledby="welcome-heading">
        <p className="eyebrow">Workspace foundation</p>
        <h1 id="welcome-heading">Your rental operations, in one place.</h1>
        <p className="welcome-copy">{appInfo.description}</p>
        <nav aria-label="Product areas">
          <ul className="section-list">
            {sections.map((section) => (
              <li key={section}>{section}</li>
            ))}
          </ul>
        </nav>
        <p className="status-note">
          The application shell is ready. Product modules will be added in
          subsequent implementation stories.
        </p>
      </section>
    </main>
  );
}
