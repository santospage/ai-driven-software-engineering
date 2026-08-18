import React from 'react';
import { render, screen } from '@testing-library/react';
import LoginCard from './LoginCard';

describe('LoginCard', () => {
  it('renders login heading', () => {
    render(<LoginCard />);
    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
  });

  it('renders welcome subtitle', () => {
    render(<LoginCard />);
    expect(
      screen.getByText('Boas-vindas! Faça seu login.'),
    ).toBeInTheDocument();
  });

  it('renders email/username form field', () => {
    render(<LoginCard />);
    expect(screen.getByLabelText(/email ou usuário/i)).toBeInTheDocument();
  });

  it('renders password form field', () => {
    render(<LoginCard />);
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
  });

  it('renders remember me checkbox', () => {
    render(<LoginCard />);
    expect(
      screen.getByRole('checkbox', { name: /lembrar-me/i }),
    ).toBeInTheDocument();
  });

  it('renders forgot password link', () => {
    render(<LoginCard />);
    expect(
      screen.getByRole('button', { name: /esqueci a senha/i }),
    ).toBeInTheDocument();
  });

  it('renders login submit button', () => {
    render(<LoginCard />);
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  it('renders social divider text', () => {
    render(<LoginCard />);
    expect(screen.getByText(/ou entre com outras contas/i)).toBeInTheDocument();
  });

  it('renders social login buttons', () => {
    render(<LoginCard />);
    expect(screen.getByLabelText(/github/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/gmail/i)).toBeInTheDocument();
  });

  it('renders signup link with text', () => {
    render(<LoginCard />);
    expect(screen.getByText(/ainda não tem conta/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /crie seu cadastro/i }),
    ).toBeInTheDocument();
  });

  it('renders banner image with alt text', () => {
    render(<LoginCard />);
    const banner = screen.getByAltText(/pessoa trabalhando em um computador/i);
    expect(banner).toBeInTheDocument();
  });

  it('has correct form structure', () => {
    render(<LoginCard />);
    const form = screen
      .getByRole('heading', { name: /login/i })
      .closest('.auth-panel');
    expect(form).toBeInTheDocument();
  });
});
