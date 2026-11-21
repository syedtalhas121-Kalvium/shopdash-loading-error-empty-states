import React from 'react';

const pulse = 'animate-pulse bg-gray-200 rounded';

const SkeletonCard = ({ variant = 'list', count = 1 }) => {
  const items = Array.from({ length: count });

  if (variant === 'kpi') {
    return (
      <>
        {items.map((_, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between" aria-label="Loading metric">
            <div className="space-y-3"><div className={`${pulse} h-3 w-20`} /><div className={`${pulse} h-7 w-24`} /></div>
            <div className={`${pulse} h-12 w-12 rounded-full`} />
          </div>
        ))}
      </>
    );
  }

  if (variant === 'product') {
    return (
      <>
        {items.map((_, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" aria-label="Loading product">
            <div className={`${pulse} h-40 w-full rounded-none`} />
            <div className="p-4 space-y-3">
              <div className="flex justify-between gap-4"><div className={`${pulse} h-4 w-36`} /><div className={`${pulse} h-4 w-14`} /></div>
              <div className={`${pulse} h-3 w-20`} />
              <div className="flex justify-between gap-4"><div className={`${pulse} h-3 w-16`} /><div className={`${pulse} h-3 w-16`} /></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (variant === 'table') {
    return (
      <>
        {items.map((_, index) => (
          <tr key={index} aria-label="Loading customer">
            <td className="px-6 py-4"><div className="flex items-center gap-3"><div className={`${pulse} h-9 w-9 rounded-full`} /><div className="space-y-2"><div className={`${pulse} h-3 w-28`} /><div className={`${pulse} h-3 w-40`} /></div></div></td>
            <td className="px-6 py-4"><div className={`${pulse} h-3 w-12`} /></td>
            <td className="px-6 py-4"><div className={`${pulse} h-3 w-20`} /></td>
            <td className="px-6 py-4"><div className={`${pulse} h-3 w-20 ml-auto`} /></td>
          </tr>
        ))}
      </>
    );
  }

  return (
    <>
      {items.map((_, index) => (
        <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between" aria-label="Loading order">
          <div className="space-y-3"><div className={`${pulse} h-4 w-20`} /><div className={`${pulse} h-3 w-32`} /></div>
          <div className="space-y-3 flex flex-col items-end"><div className={`${pulse} h-4 w-14`} /><div className={`${pulse} h-5 w-16 rounded-full`} /></div>
        </div>
      ))}
    </>
  );
};

export default SkeletonCard;
