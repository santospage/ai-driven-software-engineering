import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginCard from '../../src/components/organisms/LoginCard';

describe('Login - Signup Navigation Flow', () => {
  it('should display signup prompt at bottom of card', () => {
    render(<LoginCard />);

    expect(screen.getByText(/ainda não tem conta/i)).toBeInTheDocument();
  });

  it('should have link to signup page', () => {
    render(<LoginCard />);

    const signupLink = screen.getByRole('button', {
      name: /crie seu cadastro/i,
    });
    expect(signupLink).toBeInTheDocument();
  });

  it('should have styled signup link', () => {
    render(<LoginCard />);

    const signupLink = screen.getByRole('button', {
      name: /crie seu cadastro/i,
    });
    expect(signupLink).toHaveClass('link-button');
    expect(signupLink).toHaveClass('link-button--accent');
  });

  it('should allow clicking signup link', async () => {
    const user = userEvent.setup();
    render(<LoginCard />);

    const signupLink = screen.getByRole('button', {
      name: /crie seu cadastro/i,
    });
    await user.click(signupLink);
    expect(signupLink).toBeInTheDocument();
  });

  it('should have complete signup CTA flow', () => {
    render(<LoginCard />);

    const ctaSection = screen.getByText(/ainda não tem conta/i).closest('p');
    const signupButton = within(ctaSection).getByRole('button', {
      name: /crie seu cadastro/i,
    });

    expect(signupButton).toBeInTheDocument();
    expect(signupButton).toHaveTextContent('Crie seu cadastro!');
  });
});
