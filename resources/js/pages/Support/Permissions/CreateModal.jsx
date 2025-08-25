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
  module_id: '',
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
  } = useStore({ onClose, initialData, modelName: 'permission' });

  const { modules } = useTable();

  const handleModuleChange = value => {
    setData({ ...data, module_id: value });
  };

  const getModuleSlug = () => {
    if (!data.module_id) return '';
    const module = modules.find(m => m.id.toString() === data.module_id.toString());
    return module?.slug || '';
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
          <DialogTitle>{isEdit ? 'Editar permiso' : 'Nuevo permiso'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Edita el permiso.' : 'Crea un nuevo permiso.'} Los campos con * son
            requeridos.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} id="create-permission-form" className="space-y-3">
          <SelectField
            label="Módulo"
            name="module_id"
            value={data.module_id || ''}
            onChange={handleModuleChange}
            options={modules.map(module => ({
              value: module.id,
              label: module.name,
            }))}
            placeholder="Selecciona un módulo"
            required
            error={errors.module_id}
          />
          <InputField
            label="Nombre"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Ej: Crear Usuario"
            required
            error={errors.name}
          />
          <SlugField
            label="Slug"
            name="slug"
            value={data.slug}
            onChange={handleChange}
            placeholder="Ej: create-user"
            required
            error={errors.slug}
            prefix={getModuleSlug()}
          />
        </form>
        <DialogFooter>
          <Button type="submit" disabled={processing} form="create-permission-form">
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
