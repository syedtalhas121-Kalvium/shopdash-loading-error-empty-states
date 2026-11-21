import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message = 'We couldn’t load this data. Check your connection and try again.', onRetry }) => (
  <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-center" role="alert">
    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
      <AlertTriangle size={22} />
    </div>
    <h2 className="text-base font-bold text-gray-800">Something went wrong</h2>
    <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700">
        <RefreshCw size={15} /> Try again
      </button>
    )}
  </div>
);

export default ErrorMessage;
