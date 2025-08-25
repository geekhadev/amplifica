import Badge from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const ChannelBadge = ({ channel }) => {
  if (!channel) {
    return <span className="text-xs text-gray-500">Directo</span>;
  }

  const getChannelLabel = type => {
    switch (type) {
      case 'woocommerce':
        return 'WooCommerce';
      case 'shopify':
        return 'Shopify';
      default:
        return type;
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Badge variant="primary">{getChannelLabel(channel.type)}</Badge>
      </TooltipTrigger>
      <TooltipContent className="max-w-md whitespace-pre-line">
        <div className="mb-1 font-medium">URL del canal:</div>
        {channel.url}
      </TooltipContent>
    </Tooltip>
  );
};

export default ChannelBadge;
