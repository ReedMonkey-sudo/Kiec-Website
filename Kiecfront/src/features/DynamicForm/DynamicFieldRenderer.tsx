import type { FieldValues, UseFormRegister } from 'react-hook-form';
import type { DynamicField } from '../../types/api';

interface Props {
  field: DynamicField;
  register: UseFormRegister<FieldValues>;
  error?: string;
}

function optionValues(field: DynamicField) {
  return (field.options ?? []).map((option) =>
    typeof option === 'string' ? { label: option, value: option } : option,
  );
}

export default function DynamicFieldRenderer({ field, register, error }: Props) {
  const name = field.key;
  const label = field.label ?? field.name;
  const rules = { required: field.required ? `${label} is required` : false };
  const common = 'mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100';

  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}{field.required && <span className="ml-1 text-red-600">*</span>}
      {field.type === 'TEXTAREA' ? (
        <textarea className={common} rows={4} {...register(name, rules)} />
      ) : field.type === 'SELECT' ? (
        <select className={common} {...register(name, rules)}>
          <option value="">Select an option</option>
          {optionValues(field).map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      ) : field.type === 'RADIO' ? (
        <span className="mt-2 flex flex-wrap gap-4">
          {optionValues(field).map((option) => (
            <label key={option.value} className="flex items-center gap-2 font-normal">
              <input type="radio" value={option.value} {...register(name, rules)} />
              {option.label}
            </label>
          ))}
        </span>
      ) : field.type === 'CHECKBOX' ? (
        <span className="mt-2 block">
          <input type="checkbox" {...register(name)} className="mr-2" />
          {field.description ?? 'Yes'}
        </span>
      ) : field.type === 'BOOLEAN' ? (
        <span className="mt-2 block">
          <input type="checkbox" {...register(name)} className="mr-2" />
          Enabled
        </span>
      ) : field.type === 'FILE' || field.type === 'IMAGE' ? (
        <input className={common} type="file" accept={field.type === 'IMAGE' ? 'image/*' : undefined} {...register(name)} />
      ) : (
        <input
          className={common}
          type={field.type === 'NUMBER' ? 'number' : field.type === 'DATE' ? 'date' : field.type === 'EMAIL' ? 'email' : field.type === 'PHONE' ? 'tel' : 'text'}
          {...register(name, rules)}
        />
      )}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
      {field.description && <span className="mt-1 block text-xs font-normal text-slate-500">{field.description}</span>}
    </label>
  );
}
