import { useForm, type FieldValues } from 'react-hook-form';
import type { DynamicField } from '../../types/api';
import DynamicFieldRenderer from './DynamicFieldRenderer';

interface Props {
  fields: DynamicField[];
  onSubmit: (values: Record<string, unknown>) => void | Promise<void>;
  submitLabel?: string;
}

export default function DynamicForm({ fields, onSubmit, submitLabel = 'Save' }: Props) {
  const form = useForm<FieldValues>({ defaultValues: {} });
  const submit = async (values: FieldValues) => {
    await onSubmit(values);
  };

  return (
    <form onSubmit={form.handleSubmit(submit)} className="space-y-5">
      {fields.filter((field) => field.active).map((field) => (
        <DynamicFieldRenderer
          key={field.id}
          field={field}
          register={form.register}
          error={form.formState.errors[field.key]?.message?.toString()}
        />
      ))}
      <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
        {submitLabel}
      </button>
    </form>
  );
}
