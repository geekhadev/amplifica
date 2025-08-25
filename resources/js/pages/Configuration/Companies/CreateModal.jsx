import InputField from '@/components/form/input-field';
import SelectField from '@/components/form/select-field';
import { useStore } from '@/components/table/useStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { usePage } from '@inertiajs/react';
import { Loader2, Plus, Save } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

const initialData = {
  name: '',
  owner_id: '',
  channels: {
    woocommerce: {
      url: '',
      key: '',
      secret: '',
      is_active: false,
    },
    shopify: {
      url: '',
      key: '',
      secret: '',
      is_active: false,
    },
  },
};

export default function CreateModal({ onClose }) {
  const {
    open,
    isEdit,
    data,
    setData,
    processing,
    errors,
    handleChange,
    handleOpenChange,
    submit,
  } = useStore({ onClose, initialData, modelName: 'company' });

  const { owners } = usePage().props;

  const handleOwnerChange = value => {
    setData({ ...data, owner_id: value });
  };

  const handleChannelChange = (channelType, field, value) => {
    setData({
      ...data,
      channels: {
        ...data.channels,
        [channelType]: {
          ...data.channels[channelType],
          [field]: value,
        },
      },
    });
  };

  // Transform channels data when editing
  useEffect(() => {
    if (isEdit && data.channels && Array.isArray(data.channels)) {
      const transformedChannels = {
        woocommerce: { url: '', key: '', secret: '', is_active: false },
        shopify: { url: '', key: '', secret: '', is_active: false },
      };

      data.channels.forEach(channel => {
        transformedChannels[channel.type] = {
          url: channel.url || '',
          key: channel.key || '',
          secret: channel.secret || '',
          is_active: channel.is_active || false,
        };
      });

      setData({
        ...data,
        channels: transformedChannels,
      });
    }
  }, [isEdit, data.channels]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className="cursor-pointer gap-2">
          <Plus className="size-3" />
          Nuevo
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[1000px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Editar empresa' : 'Nueva empresa'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Edita la empresa.' : 'Crea una nueva empresa.'} Los campos con * son
            requeridos.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} id="create-company-form" className="space-y-6">
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <SelectField
                label="Propietario"
                name="owner_id"
                value={data.owner_id || ''}
                onChange={handleOwnerChange}
                options={owners.map(owner => ({
                  value: owner.id,
                  label: owner.name,
                }))}
                placeholder="Selecciona un propietario"
                required
                error={errors.owner_id}
              />
              <InputField
                label="Nombre"
                name="name"
                value={data.name}
                onChange={handleChange}
                placeholder="Ej: Home Store"
                required
                error={errors.name}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Configuración de Canales</h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {['woocommerce', 'shopify'].map(channel => (
                <Card className="col-span-1" key={channel}>
                  <CardHeader>
                    <CardTitle className="text-base">{channel}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <InputField
                      label="URL de la tienda"
                      name={`${channel}_url`}
                      value={data.channels?.[channel]?.url || ''}
                      onChange={e => handleChannelChange(channel, 'url', e.target.value)}
                      placeholder="https://mi-tienda.com"
                      error={errors[`channels.${channel}.url`]}
                    />
                    <InputField
                      label="Consumer Key"
                      name={`${channel}_key`}
                      value={data.channels?.[channel]?.key || ''}
                      onChange={e => handleChannelChange(channel, 'key', e.target.value)}
                      placeholder="ck_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                      error={errors[`channels.${channel}.key`]}
                    />
                    <InputField
                      label="Consumer Secret"
                      name={`${channel}_secret`}
                      value={data.channels?.[channel]?.secret || ''}
                      onChange={e => handleChannelChange(channel, 'secret', e.target.value)}
                      placeholder="cs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                      error={errors[`channels.${channel}.secret`]}
                    />
                    <div className="flex items-center space-x-2">
                      <Switch
                        id={`${channel}-active`}
                        checked={data.channels?.[channel]?.is_active || false}
                        onCheckedChange={checked => {
                          if (
                            data.channels?.[channel]?.url &&
                            data.channels?.[channel]?.key &&
                            data.channels?.[channel]?.secret
                          ) {
                            handleChannelChange(channel, 'is_active', checked);
                          } else {
                            toast.error(
                              `Por favor, complete todos los campos requeridos para activar el canal ${channel}.`
                            );
                          }
                        }}
                      />
                      <Label htmlFor={`${channel}-active`}>Activar canal {channel}</Label>
                    </div>
                    {errors[`channels.${channel}.is_active`] && (
                      <p className="text-sm text-red-500">
                        {errors[`channels.${channel}.is_active`]}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </form>
        <DialogFooter>
          <Button type="submit" disabled={processing} form="create-company-form">
            {processing ? (
              <Loader2 className="size-3 animate-spin" />
            ) : (
              <>
                <Save className="size-3" /> Guardar
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
