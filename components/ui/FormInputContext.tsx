import { cn } from "@/lib/utils";
import { useFormContext } from "react-hook-form";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelClassName?: string;
  name: string;
  inputStyle?: string;
}

export default function FormInputContext({
  label,
  labelClassName,
  name,
  inputStyle,
  ...props
}: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors?.[name]?.message as string | undefined;

  const hasError = !!error;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={name}
          className={cn("text-sm font-medium text-gray-600", labelClassName)}
        >
          {label}
        </label>
      )}

      <input
        id={name}
        {...register(name)}
        {...props}
        className={cn(
          "w-full rounded-xl border-2 border-border px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary",
          hasError &&
          "border-red-500 bg-red-50 text-red-900 placeholder:text-red-300 focus:border-red-500",
          inputStyle
        )}
      />

      {hasError && (
        <span className="text-[11px] font-medium text-red-500 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
}
