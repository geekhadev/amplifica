import InputField from '@/components/form/input-field';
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
  slug: '',
  orden: '',
};

export default function CreateModal({ onClose }) {
  const { open, isEdit, data, processing, errors, handleChange, handleOpenChange, submit } =
    useStore({ onClose, initialData, modelName: 'system' });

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
          <DialogTitle>{isEdit ? 'Editar sistema' : 'Nuevo sistema'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Edita el sistema.' : 'Crea un nuevo sistema.'} Los campos con * son
            requeridos.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} id="create-system-form" className="space-y-3">
          <InputField
            label="Nombre"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Ej: Facturación"
            required
            error={errors.name}
          />
          <InputField
            label="Slug"
            name="slug"
            value={data.slug}
            onChange={handleChange}
            placeholder="Ej: sale"
            required
            error={errors.slug}
          />
          <InputField
            label="Orden"
            name="orden"
            type="number"
            value={data.orden}
            onChange={handleChange}
            placeholder="Ej: 1"
            required
            error={errors.orden}
            min="1"
          />
        </form>
        <DialogFooter>
          <Button type="submit" disabled={processing} form="create-system-form">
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
