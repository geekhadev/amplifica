/**
 * Utility functions for order status handling
 */

/**
 * Get the appropriate color classes for an order status badge
 * @param {string} status - The order status
 * @returns {string} Tailwind CSS classes for the badge
 */
export const getOrderStatusColor = status => {
  switch (status) {
    case 'on-hold':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'processing':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'completed':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'cancelled':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'refunded':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'failed':
      return 'bg-gray-100 text-gray-800 border-gray-200';
    case 'checkout-draft':
      return 'bg-slate-100 text-slate-800 border-slate-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

/**
 * Get the human-readable label for an order status
 * @param {string} status - The order status
 * @returns {string} The human-readable label
 */
export const getOrderStatusLabel = status => {
  switch (status) {
    case 'on-hold':
      return 'En espera';
    case 'pending':
      return 'Pendiente';
    case 'processing':
      return 'En Proceso';
    case 'completed':
      return 'Completado';
    case 'cancelled':
      return 'Cancelado';
    case 'refunded':
      return 'Reembolsado';
    case 'failed':
      return 'Fallido';
    case 'checkout-draft':
      return 'Borrador';
    default:
      return 'Desconocido';
  }
};

/**
 * Get the icon name for an order status
 * @param {string} status - The order status
 * @returns {string} The icon name
 */
export const getOrderStatusIcon = status => {
  switch (status) {
    case 'on-hold':
      return 'pause';
    case 'pending':
      return 'clock';
    case 'processing':
      return 'loader-2';
    case 'completed':
      return 'check-circle';
    case 'cancelled':
      return 'x-circle';
    case 'refunded':
      return 'rotate-ccw';
    case 'failed':
      return 'alert-circle';
    case 'checkout-draft':
      return 'file-text';
    default:
      return 'help-circle';
  }
};

/**
 * Get all available order statuses with their labels and colors
 * @returns {Array} Array of status objects with label, value, and color
 */
export const getOrderStatuses = () => {
  return [
    { value: 'on-hold', label: 'En espera', color: 'orange' },
    { value: 'pending', label: 'Pendiente', color: 'yellow' },
    { value: 'processing', label: 'En Proceso', color: 'blue' },
    { value: 'completed', label: 'Completado', color: 'green' },
    { value: 'cancelled', label: 'Cancelado', color: 'red' },
    { value: 'refunded', label: 'Reembolsado', color: 'purple' },
    { value: 'failed', label: 'Fallido', color: 'gray' },
    { value: 'checkout-draft', label: 'Borrador', color: 'slate' },
  ];
};
