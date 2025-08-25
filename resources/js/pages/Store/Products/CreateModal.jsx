import InputField from '@/components/form/input-field';
import SelectField from '@/components/form/select-field';
import { useStore } from '@/components/table/useStore';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Loader2, Plus, Save } from 'lucide-react';

const initialData = {
  name: '',
  sku_part: '',
  price: '',
  channel_id: '',
};

export default function CreateModal({ onClose, channels = [] }) {
  const { open, isEdit, data, processing, errors, handleChange, handleOpenChange, submit } =
    useStore({ onClose, initialData, modelName: 'product' });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className="cursor-pointer gap-2">
          <Plus className="size-3" />
          Nuevo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Editar producto' : 'Nuevo producto'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Edita el producto.' : 'Crea un nuevo producto.'} Los campos con * son
            requeridos.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} id="create-product-form" className="space-y-3">
          <InputField
            label="Nombre"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Ej: Laptop"
            required
            error={errors.name}
          />
          <InputField
            label="SKU Part"
            name="sku_part"
            value={data.sku_part}
            onChange={handleChange}
            placeholder="Ej: SKU-001"
            error={errors.sku_part}
          />
          <InputField
            label="Precio"
            name="price"
            value={data.price}
            onChange={handleChange}
            placeholder="Ej: 100000"
            error={errors.price}
          />
          <SelectField
            label="Canal"
            name="channel_id"
            value={data.channel_id}
            onChange={handleChange}
            placeholder="Selecciona un canal"
            options={[
              { value: '', label: 'Directo' },
              ...channels.map(channel => ({
                value: channel.id,
                label: channel.type === 'woocommerce' ? 'WooCommerce' : channel.type,
              })),
            ]}
            error={errors.channel_id}
          />
        </form>
        <DialogFooter>
          <Button type="submit" disabled={processing} form="create-product-form">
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
