import React from 'react';

const SocialIconButton = ({ icon, label, alt, type = 'button' }) => (
  <button
    type={type}
    className="social-icon-button"
    aria-label={label}
    title={label}
  >
    <img src={icon} alt={alt || label} />
  </button>
);

export default SocialIconButton;
