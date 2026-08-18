import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginCard from '../../src/components/organisms/LoginCard';

describe('Login - Social Authentication Flow', () => {
  it('should display social login section', () => {
    render(<LoginCard />);

    expect(screen.getByText(/ou entre com outras contas/i)).toBeInTheDocument();
  });

  it('should have divider with text between form and social buttons', () => {
    render(<LoginCard />);

    const divider = screen.getByText(/ou entre com outras contas/i);
    expect(divider).toBeInTheDocument();
  });

  it('should render GitHub social login button', () => {
    render(<LoginCard />);

    const githubButton = screen.getByLabelText(/github/i);
    expect(githubButton).toBeInTheDocument();
    expect(githubButton).toHaveAttribute('type', 'button');
  });

  it('should render Gmail social login button', () => {
    render(<LoginCard />);

    const gmailButton = screen.getByLabelText(/gmail/i);
    expect(gmailButton).toBeInTheDocument();
    expect(gmailButton).toHaveAttribute('type', 'button');
  });

  it('should have accessible labels for social buttons', () => {
    render(<LoginCard />);

    const socialButtonsSection = screen.getByLabelText(
      /login com redes sociais/i,
    );
    expect(socialButtonsSection).toBeInTheDocument();

    const githubButton = within(socialButtonsSection).getByLabelText(/github/i);
    const gmailButton = within(socialButtonsSection).getByLabelText(/gmail/i);

    expect(githubButton).toBeInTheDocument();
    expect(gmailButton).toBeInTheDocument();
  });

  it('should allow clicking social buttons', async () => {
    const user = userEvent.setup();
    render(<LoginCard />);

    const githubButton = screen.getByLabelText(/github/i);
    const gmailButton = screen.getByLabelText(/gmail/i);

    await user.click(githubButton);
    expect(githubButton).toBeInTheDocument();

    await user.click(gmailButton);
    expect(gmailButton).toBeInTheDocument();
  });
});
