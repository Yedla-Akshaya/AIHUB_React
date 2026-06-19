import React from 'react';
import Badge from '../ui/Badge';

export default function OrderStatusBadge({ status }) {
  const config = {
    pending: { label: 'Pending', variant: 'yellow' },
    shipped: { label: 'Shipped', variant: 'blue' },
    delivered: { label: 'Delivered', variant: 'green' },
    cancelled: { label: 'Cancelled', variant: 'red' },
  };

  const current = config[status?.toLowerCase()] || { label: status, variant: 'gray' };
  return <Badge variant={current.variant}>{current.label}</Badge>;
}