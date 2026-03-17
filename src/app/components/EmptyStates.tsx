import React from 'react';
import { useNavigate } from 'react-router';
import { ShoppingBag, PackageOpen, Search, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
      {icon && (
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
          {icon}
        </div>
      )}
      <h2 className="text-2xl font-semibold text-foreground mb-2">{title}</h2>
      <p className="text-muted-foreground max-w-md mb-6">{description}</p>
      {action && (
        <Button size="lg" onClick={action.onClick} className="rounded-full">
          {action.label}
        </Button>
      )}
    </div>
  );
};

export const EmptyCart: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <EmptyState
      icon={<ShoppingBag className="w-10 h-10 text-muted-foreground" />}
      title="Your cart is empty"
      description="Looks like you haven't added anything to your cart yet. Start shopping to find amazing products!"
      action={{
        label: 'Start Shopping',
        onClick: () => navigate('/products'),
      }}
    />
  );
};

export const EmptyOrders: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <EmptyState
      icon={<PackageOpen className="w-10 h-10 text-muted-foreground" />}
      title="No orders yet"
      description="You haven't placed any orders yet. Browse our products and place your first order!"
      action={{
        label: 'Browse Products',
        onClick: () => navigate('/products'),
      }}
    />
  );
};

export const NoSearchResults: React.FC<{ query: string; onClear: () => void }> = ({
  query,
  onClear,
}) => {
  return (
    <EmptyState
      icon={<Search className="w-10 h-10 text-muted-foreground" />}
      title="No results found"
      description={`We couldn't find any products matching "${query}". Try different keywords or browse our categories.`}
      action={{
        label: 'Clear Search',
        onClick: onClear,
      }}
    />
  );
};

export const ErrorState: React.FC<{ message?: string; onRetry?: () => void }> = ({
  message = 'Something went wrong',
  onRetry,
}) => {
  return (
    <EmptyState
      icon={<AlertCircle className="w-10 h-10 text-destructive" />}
      title="Oops! Something went wrong"
      description={message}
      action={
        onRetry
          ? {
              label: 'Try Again',
              onClick: onRetry,
            }
          : undefined
      }
    />
  );
};
