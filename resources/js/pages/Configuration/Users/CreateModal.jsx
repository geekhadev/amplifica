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
  email: '',
};

export default function CreateModal({ onClose }) {
  const { open, isEdit, data, processing, errors, handleChange, handleOpenChange, submit } =
    useStore({ onClose, initialData, modelName: 'user' });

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
          <DialogTitle>{isEdit ? 'Editar usuario' : 'Nuevo usuario'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Edita el usuario.' : 'Crea un nuevo usuario.'} Los campos con * son
            requeridos.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} id="create-user-form" className="space-y-3">
          <InputField
            label="Nombre"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Ej: Juan Perez"
            required
            error={errors.name}
          />
          <InputField
            label="Email"
            name="email"
            value={data.email}
            onChange={handleChange}
            placeholder="Ej: juan.perez@amplifica.io"
            required
            error={errors.email}
            type="email"
          />
        </form>
        <DialogFooter>
          <Button type="submit" disabled={processing} form="create-user-form">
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
