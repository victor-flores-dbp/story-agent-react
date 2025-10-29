import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Story Forge',
  description: 'Generate actionable user stories from your product requirements.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <main className="app-main">
            <header className="app-header">
              <div>
                <p className="eyebrow">Productivity Toolkit</p>
                <h1 className="headline">Story Forge</h1>
                <p className="subhead">
                  Transform product ideas into structured user stories in seconds.
                </p>
              </div>
            </header>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
