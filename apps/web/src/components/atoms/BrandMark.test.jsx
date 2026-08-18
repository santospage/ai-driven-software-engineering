import React from 'react';
import { render, screen } from '@testing-library/react';
import BrandMark from './BrandMark';

describe('BrandMark', () => {
  it('renders brand mark with code and connect text', () => {
    render(<BrandMark />);

    const codePart = screen.getByText('code');
    const connectPart = screen.getByText('connect');

    expect(codePart).toBeInTheDocument();
    expect(connectPart).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<BrandMark className="custom-class" />);

    const brandMark = container.querySelector('.brand-mark');
    expect(brandMark).toHaveClass('custom-class');
    expect(brandMark).toHaveClass('brand-mark');
  });

  it('has accessibility label', () => {
    render(<BrandMark />);

    const brandMark = screen.getByLabelText('Code Connect brand');
    expect(brandMark).toBeInTheDocument();
  });
});
