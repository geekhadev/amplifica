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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Plus, Save } from 'lucide-react';

const initialData = {
  name: '',
};

export default function CreateModal({ onClose }) {
  const { open, isEdit, data, processing, errors, handleChange, handleOpenChange, submit } =
    useStore({ onClose, initialData, modelName: 'type_user' });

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
          <DialogTitle>{isEdit ? 'Editar tipo de usuario' : 'Nuevo tipo de usuario'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Edita el tipo de usuario.' : 'Crea un nuevo tipo de usuario.'} Los campos con
            * son requeridos.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} id="create-type-user-form" className="space-y-3">
          <div className="items-center gap-4">
            <Label htmlFor="name">
              Nombre <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              name="name"
              placeholder="Ej: Administrador"
              defaultValue={data.name || ''}
              onChange={handleChange}
              required
            />
            {data.name && errors.name && (
              <p className="mt-1 ml-2 text-xs text-red-500">{errors.name}</p>
            )}
          </div>
        </form>
        <DialogFooter>
          <Button type="submit" disabled={processing} form="create-type-user-form">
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
