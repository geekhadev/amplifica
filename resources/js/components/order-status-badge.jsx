import Badge from '@/components/ui/badge';
import { getOrderStatusColor, getOrderStatusLabel } from '@/lib/order-status-utils';

const OrderStatusBadge = ({ status, className = '' }) => {
  return (
    <Badge className={`${getOrderStatusColor(status)} ${className}`}>
      {getOrderStatusLabel(status)}
    </Badge>
  );
};

export default OrderStatusBadge;
