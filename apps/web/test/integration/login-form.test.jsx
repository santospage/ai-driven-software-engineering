import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginCard from '../../src/components/organisms/LoginCard';

describe('Login - Form Submission Flow', () => {
  it('should render login form with all required fields', () => {
    render(<LoginCard />);

    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email ou usuário/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^login/i })).toBeInTheDocument();
  });

  it('should allow user to enter credentials', async () => {
    const user = userEvent.setup();
    render(<LoginCard />);

    const emailInput = screen.getByLabelText(/email ou usuário/i);
    const passwordInput = screen.getByLabelText(/senha/i);

    await user.type(emailInput, 'usuario123');
    await user.type(passwordInput, 'senha123');

    expect(emailInput).toHaveValue('usuario123');
    expect(passwordInput).toHaveValue('senha123');
  });

  it('should have remember me checkbox option', () => {
    render(<LoginCard />);

    const rememberCheckbox = screen.getByRole('checkbox', {
      name: /lembrar-me/i,
    });
    expect(rememberCheckbox).toBeInTheDocument();
  });

  it('should allow toggling remember me option', async () => {
    const user = userEvent.setup();
    render(<LoginCard />);

    const rememberCheckbox = screen.getByRole('checkbox', {
      name: /lembrar-me/i,
    });
    expect(rememberCheckbox).not.toBeChecked();

    await user.click(rememberCheckbox);
    expect(rememberCheckbox).toBeChecked();

    await user.click(rememberCheckbox);
    expect(rememberCheckbox).not.toBeChecked();
  });

  it('should have forgot password link', () => {
    render(<LoginCard />);

    const forgotLink = screen.getByRole('button', { name: /esqueci a senha/i });
    expect(forgotLink).toBeInTheDocument();
  });

  it('should have submit button with arrow icon', () => {
    render(<LoginCard />);

    const submitButton = screen.getByRole('button', { name: /^login/i });
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toHaveTextContent('→');
  });
});
