import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SocialIconButton from './SocialIconButton';

describe('SocialIconButton', () => {
  it('renders button with icon image', () => {
    render(
      <SocialIconButton icon="/github.png" label="GitHub" alt="GitHub Logo" />,
    );

    const image = screen.getByAltText('GitHub Logo');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/github.png');
  });

  it('has aria-label for accessibility', () => {
    render(
      <SocialIconButton icon="/github.png" label="GitHub" alt="GitHub Logo" />,
    );

    const button = screen.getByLabelText('GitHub');
    expect(button).toBeInTheDocument();
  });

  it('has title attribute for tooltip', () => {
    render(
      <SocialIconButton icon="/github.png" label="GitHub" alt="GitHub Logo" />,
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('title', 'GitHub');
  });

  it('uses default type as button', () => {
    render(
      <SocialIconButton icon="/github.png" label="Gmail" alt="Gmail Logo" />,
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('accepts custom type prop', () => {
    render(
      <SocialIconButton
        icon="/github.png"
        label="GitHub"
        alt="GitHub Logo"
        type="submit"
      />,
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  it('can be clicked', async () => {
    const user = userEvent.setup();
    render(
      <SocialIconButton icon="/github.png" label="GitHub" alt="GitHub Logo" />,
    );

    const button = screen.getByRole('button');
    await user.click(button);
    expect(button).toBeInTheDocument();
  });
});
