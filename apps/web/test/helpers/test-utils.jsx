import React from 'react';
import { render } from '@testing-library/react';

/**
 * Custom render function that wraps components with necessary providers
 * @param {React.ReactElement} ui - Component to render
 * @param {Object} options - Render options
 * @returns {Object} render result with custom queries
 */
const customRender = (ui, options = {}) => {
  return render(ui, { ...options });
};

// eslint-disable-next-line react/only-export-components
export * from '@testing-library/react';
export { customRender as render };
