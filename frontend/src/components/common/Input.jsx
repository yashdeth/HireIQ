import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, helper, className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && <label className="label" htmlFor={props.id}>{label}</label>}
      <input
        ref={ref}
        className={`input ${error ? 'input-error' : ''} ${className}`}
        {...props}
      />
      {error && <p className="error-text">{error}</p>}
      {helper && !error && <p className="helper-text">{helper}</p>}
    </div>
  );
});

export default Input;