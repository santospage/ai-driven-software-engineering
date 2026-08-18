import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('Login - App Shell & Visual Layout', () => {
  it('should render app shell with proper structure', () => {
    render(<App />);

    const appShell = screen.getByRole('main');
    expect(appShell).toBeInTheDocument();
    expect(appShell).toHaveClass('app-shell');
  });

  it('should render background decorative mark', () => {
    const { container } = render(<App />);

    const backgroundMark = container.querySelector('.background-mark');
    expect(backgroundMark).toBeInTheDocument();
    expect(backgroundMark).toHaveAttribute('aria-hidden', 'true');
  });

  it('should have decorative C letters in background', () => {
    const { container } = render(<App />);

    const spans = container.querySelectorAll('.background-mark span');
    expect(spans).toHaveLength(2);
  });

  it('should render login card inside app shell', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
  });

  it('should render banner image in auth visual section', () => {
    render(<App />);

    const banner = screen.getByAltText(/pessoa trabalhando em um computador/i);
    expect(banner).toBeInTheDocument();
  });

  it('should render brand mark on banner', () => {
    render(<App />);

    const brandMark = screen.getByLabelText(/code connect brand/i);
    expect(brandMark).toBeInTheDocument();
  });

  it('should have dark theme styling applied', () => {
    const { container } = render(<App />);

    const authShell = container.querySelector('.auth-shell');
    expect(authShell).toBeInTheDocument();
    expect(authShell).toHaveStyle({
      background: expect.stringContaining('rgba'),
    });
  });
});
