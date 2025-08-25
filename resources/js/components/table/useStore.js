import { useTable } from '@/components/table/table.context';
import { useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export const useStore = ({ onClose, initialData, modelName = 'company' }) => {
  const [open, setOpen] = useState(false);

  const { baseUrl, itemSelected } = useTable();

  const isEdit = !!itemSelected;

  const { data, setData, post, patch, processing, errors, reset } = useForm(initialData);

  useEffect(() => {
    if (isEdit) {
      setData({ ...itemSelected });
      setOpen(true);
    }
  }, [itemSelected]);

  const handleOpenChange = newOpen => {
    if (!newOpen) {
      resetForm();
    }
    setOpen(newOpen);
  };

  const submit = e => {
    e.preventDefault();

    const method = isEdit ? patch : post;
    const url = isEdit
      ? route(`${baseUrl}.update`, { [modelName]: itemSelected.id })
      : route(`${baseUrl}.store`);

    method(url, { onSuccess: resetForm });
  };

  const resetForm = () => {
    setOpen(false);
    reset();
    setData(initialData);
    onClose?.();
  };

  const handleChange = e => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setData({ ...data, [name]: value });
  };

  return {
    open,
    isEdit,
    data,
    setData,
    processing,
    errors,
    resetForm,
    handleChange,
    handleSelectChange,
    handleOpenChange,
    submit,
  };
};
