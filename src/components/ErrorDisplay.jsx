import React from 'react';
import { Tv } from 'lucide-react';

/**
 * ErrorDisplay — Full-screen error state with a friendly message.
 *
 * @param {Object} props
 * @param {string} props.message — The error message to display.
 */
const ErrorDisplay = ({ message }) => (
  <div
    id="error-screen"
    className="min-h-screen bg-slate-950 flex items-center justify-center text-white"
  >
    <div className="bg-red-900/50 p-8 rounded-xl border border-red-500 text-center max-w-md">
      <Tv className="w-16 h-16 text-red-400 mx-auto mb-4" />
      <h2 className="text-2xl font-bold mb-2">Oops!</h2>
      <p className="text-red-200">{message}</p>
    </div>
  </div>
);

export default ErrorDisplay;
