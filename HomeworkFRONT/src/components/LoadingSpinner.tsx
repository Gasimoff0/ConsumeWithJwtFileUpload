import { Loader2 } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <Loader2 className="w-12 h-12 animate-spin text-primary-600" />
    </div>
  );
};

export default LoadingSpinner;
