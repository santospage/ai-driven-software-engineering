import React from 'react';

const FormField = ({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  autoComplete,
}) => (
  <label className="form-field" htmlFor={id}>
    <span className="form-field__label">{label}</span>
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
    />
  </label>
);

export default FormField;
