import React from 'react';

interface ErrorAlertProps {
  message: string;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ message }) => (
  <div className="error-alert">
    <h3>Error!</h3>
    <p>{message}</p>
  </div>
);

export default ErrorAlert;