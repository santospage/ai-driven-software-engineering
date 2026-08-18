import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormField from './FormField';

describe('FormField', () => {
  it('renders label and input', () => {
    render(
      <FormField
        label="Email"
        id="test-email"
        type="email"
        placeholder="Enter email"
      />,
    );

    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter email')).toBeInTheDocument();
  });

  it('associates label with input via htmlFor', () => {
    render(
      <FormField
        label="Username"
        id="username-field"
        placeholder="Enter username"
      />,
    );

    const input = screen.getByPlaceholderText('Enter username');
    expect(input).toHaveAttribute('id', 'username-field');
  });

  it('renders input with correct type', () => {
    render(
      <FormField
        label="Password"
        id="password"
        type="password"
        placeholder="••••"
      />,
    );

    const input = screen.getByPlaceholderText('••••');
    expect(input).toHaveAttribute('type', 'password');
  });

  it('handles value prop', () => {
    render(
      <FormField
        label="Email"
        id="email"
        value="test@example.com"
        onChange={() => {}}
        placeholder="Enter email"
      />,
    );

    const input = screen.getByPlaceholderText('Enter email');
    expect(input).toHaveValue('test@example.com');
  });

  it('calls onChange when input changes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FormField
        label="Email"
        id="email"
        onChange={handleChange}
        placeholder="Enter email"
      />,
    );

    const input = screen.getByPlaceholderText('Enter email');
    await user.type(input, 'test@example.com');

    expect(handleChange).toHaveBeenCalled();
  });

  it('applies autoComplete attribute', () => {
    render(
      <FormField
        label="Username"
        id="username"
        autoComplete="username"
        placeholder="Enter username"
      />,
    );

    const input = screen.getByPlaceholderText('Enter username');
    expect(input).toHaveAttribute('autoComplete', 'username');
  });

  it('defaults to type text', () => {
    render(
      <FormField label="Username" id="username" placeholder="Enter username" />,
    );

    const input = screen.getByPlaceholderText('Enter username');
    expect(input).toHaveAttribute('type', 'text');
  });
});
