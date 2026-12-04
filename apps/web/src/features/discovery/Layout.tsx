import type { ReactNode } from 'react';
import { disclaimerText, METHODOLOGY_URL } from '../../lib/disclaimer.ts';
import './discovery.css';

export interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="site">
      <header className="site-header">
        <a className="brand" href="#/">
          <span className="brand-name">Rage Against the Landlord</span>
          <span className="brand-tag">San Francisco</span>
        </a>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <p>{disclaimerText()}</p>
        <p>
          <a href={METHODOLOGY_URL} target="_blank" rel="noreferrer">
            How we research the law
          </a>
        </p>
      </footer>
    </div>
  );
}
