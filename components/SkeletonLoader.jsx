import React from 'react';

const SkeletonLoader = ({ 
  variant = 'rectangular', 
  width = '100%', 
  height = '20px',
  className = '',
  animation = true 
}) => {
  const baseClasses = `bg-gray-200 dark:bg-gray-700 ${animation ? 'animate-shimmer' : ''}`;
  
  const variantClasses = {
    rectangular: 'rounded',
    circular: 'rounded-full',
    text: 'rounded h-4',
    card: 'rounded-lg h-48',
    avatar: 'rounded-full w-10 h-10'
  };

  const style = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height
  };

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={style}
    />
  );
};

// Pre-built skeleton components for common use cases
export const CardSkeleton = ({ className = '' }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 ${className}`}>
    <SkeletonLoader variant="rectangular" height="200px" className="mb-4" />
    <SkeletonLoader variant="text" width="60%" className="mb-2" />
    <SkeletonLoader variant="text" width="40%" className="mb-4" />
    <div className="flex justify-between items-center">
      <SkeletonLoader variant="text" width="30%" />
      <SkeletonLoader variant="rectangular" width="80px" height="32px" />
    </div>
  </div>
);

export const ListItemSkeleton = ({ className = '' }) => (
  <div className={`flex items-center space-x-4 p-4 ${className}`}>
    <SkeletonLoader variant="avatar" />
    <div className="flex-1">
      <SkeletonLoader variant="text" width="70%" className="mb-2" />
      <SkeletonLoader variant="text" width="40%" />
    </div>
    <SkeletonLoader variant="rectangular" width="60px" height="24px" />
  </div>
);

export const TableRowSkeleton = ({ columns = 4, className = '' }) => (
  <tr className={className}>
    {Array.from({ length: columns }).map((_, index) => (
      <td key={index} className="px-6 py-4">
        <SkeletonLoader variant="text" width={`${Math.random() * 40 + 40}%`} />
      </td>
    ))}
  </tr>
);

export const ProfileSkeleton = ({ className = '' }) => (
  <div className={`flex items-center space-x-6 p-6 ${className}`}>
    <SkeletonLoader variant="circular" width="80px" height="80px" />
    <div className="flex-1">
      <SkeletonLoader variant="text" width="50%" height="24px" className="mb-3" />
      <SkeletonLoader variant="text" width="70%" className="mb-2" />
      <SkeletonLoader variant="text" width="40%" />
    </div>
  </div>
);

export const CarCardSkeleton = ({ className = '' }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-6 ${className}`}>
    <SkeletonLoader variant="rectangular" height="200px" className="mb-4 rounded-2xl" />
    <div className="flex justify-between items-start mb-3">
      <SkeletonLoader variant="text" width="60%" height="20px" />
      <SkeletonLoader variant="rectangular" width="60px" height="24px" className="rounded-full" />
    </div>
    <SkeletonLoader variant="text" width="40%" className="mb-4" />
    <SkeletonLoader variant="rectangular" width="100%" height="40px" className="rounded-xl" />
  </div>
);

export default SkeletonLoader;
