import InputField from '@/components/form/input-field';
import SelectField from '@/components/form/select-field';
import SlugField from '@/components/form/slug-field';
import { useTable } from '@/components/table/table.context';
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
  system_id: '',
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
  } = useStore({ onClose, initialData, modelName: 'module' });

  const { systems } = useTable();

  const handleSystemChange = value => {
    setData({ ...data, system_id: value });
  };

  const getSystemSlug = () => {
    if (!data.system_id) return '';
    const system = systems.find(s => s.id.toString() === data.system_id.toString());
    return system?.slug || '';
  };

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
          <DialogTitle>{isEdit ? 'Editar módulo' : 'Nuevo módulo'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Edita el módulo.' : 'Crea un nuevo módulo.'} Los campos con * son requeridos.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} id="create-module-form" className="space-y-3">
          <SelectField
            label="Sistema"
            name="system_id"
            value={data.system_id || ''}
            onChange={handleSystemChange}
            options={systems.map(system => ({
              value: system.id,
              label: system.name,
            }))}
            placeholder="Selecciona un sistema"
            required
            error={errors.system_id}
          />
          <InputField
            label="Nombre"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Ej: Usuarios"
            required
            error={errors.name}
          />
          <SlugField
            label="Slug"
            name="slug"
            value={data.slug}
            onChange={handleChange}
            placeholder="Ej: users"
            required
            error={errors.slug}
            prefix={getSystemSlug()}
          />
        </form>
        <DialogFooter>
          <Button type="submit" disabled={processing} form="create-module-form">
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
