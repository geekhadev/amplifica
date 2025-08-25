const ChannelStatusIndicators = ({ channels = [] }) => {
  const getChannelStatus = type => {
    const channel = channels.find(ch => ch.type === type);
    return {
      isActive: channel?.is_active || false,
      hasCredentials: !!(channel?.url && channel?.key && channel?.secret),
      channel,
    };
  };

  const woocommerceStatus = getChannelStatus('woocommerce');
  const shopifyStatus = getChannelStatus('shopify');

  const getStatusColor = status => {
    if (status.isActive && status.hasCredentials) {
      return 'bg-green-500 shadow-sm';
    } else if (status.hasCredentials && !status.isActive) {
      return 'bg-yellow-500 shadow-sm';
    } else {
      return 'bg-gray-300';
    }
  };

  const getStatusText = (type, status) => {
    if (status.isActive && status.hasCredentials) {
      return `${type}: Conectado y activo`;
    } else if (status.hasCredentials && !status.isActive) {
      return `${type}: Configurado pero inactivo`;
    } else {
      return `${type}: No configurado`;
    }
  };

  const getChannelLabel = type => {
    return type === 'woocommerce' ? 'WooCommerce' : 'Shopify';
  };

  return (
    <div className="flex items-center gap-4">
      {/* WooCommerce Indicator */}
      <div
        className="group flex cursor-help items-center gap-2"
        title={getStatusText('WooCommerce', woocommerceStatus)}
      >
        <div
          className={`h-3 w-3 rounded-full transition-all duration-200 ${getStatusColor(woocommerceStatus)} ${
            !(woocommerceStatus.isActive && woocommerceStatus.hasCredentials)
              ? 'opacity-40'
              : 'opacity-100'
          } group-hover:scale-110`}
        />
        <span
          className={`text-xs font-semibold transition-colors duration-200 ${
            woocommerceStatus.isActive && woocommerceStatus.hasCredentials
              ? 'text-green-700'
              : woocommerceStatus.hasCredentials
                ? 'text-yellow-700'
                : 'text-gray-500'
          }`}
        >
          {getChannelLabel('woocommerce')}
        </span>
      </div>

      {/* Shopify Indicator */}
      <div
        className="group flex cursor-help items-center gap-2"
        title={getStatusText('Shopify', shopifyStatus)}
      >
        <div
          className={`h-3 w-3 rounded-full transition-all duration-200 ${getStatusColor(shopifyStatus)} ${
            !(shopifyStatus.isActive && shopifyStatus.hasCredentials) ? 'opacity-40' : 'opacity-100'
          } group-hover:scale-110`}
        />
        <span
          className={`text-xs font-semibold transition-colors duration-200 ${
            shopifyStatus.isActive && shopifyStatus.hasCredentials
              ? 'text-green-700'
              : shopifyStatus.hasCredentials
                ? 'text-yellow-700'
                : 'text-gray-500'
          }`}
        >
          {getChannelLabel('shopify')}
        </span>
      </div>
    </div>
  );
};

export default ChannelStatusIndicators;
