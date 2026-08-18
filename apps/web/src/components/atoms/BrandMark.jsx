import React from 'react';

const BrandMark = ({ className = '' }) => (
  <div
    className={`brand-mark ${className}`.trim()}
    aria-label="Code Connect brand"
  >
    <span className="brand-mark__code">code</span>
    <span className="brand-mark__connect">connect</span>
  </div>
);

export default BrandMark;
