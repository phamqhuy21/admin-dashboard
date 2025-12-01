import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Input from "../form/input/InputField";
import Select from "../form/Select";
import Label from "../form/Label";
import Button from "../ui/button/Button";

export interface FilterField {
  name: string;
  label: string;
  type: "text" | "number" | "email" | "select" | "date";
  placeholder?: string;
  options?: { value: string; label: string }[];
  defaultValue?: string | number;
  isDefault?: boolean; // Field that always shows
}

interface FilterProps {
  fields: FilterField[];
  onFilter: (data: Record<string, any>) => void;
  onReset?: () => void;
  defaultValues?: Record<string, any>;
}

export default function Filter({
  fields,
  onFilter,
  onReset,
  defaultValues = {},
}: FilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { control, handleSubmit, reset } = useForm({
    defaultValues,
  });

  const defaultFields = fields.filter((field) => field.isDefault);
  const advancedFields = fields.filter((field) => !field.isDefault);

  const onSubmit = (data: Record<string, any>) => {
    onFilter(data);
  };

  const handleReset = () => {
    reset();
    if (onReset) {
      onReset();
    }
  };

  const renderField = (field: FilterField) => (
    <Controller
      key={field.name}
      name={field.name}
      control={control}
      defaultValue={field.defaultValue || ""}
      render={({ field: { onChange, value } }) => {
        if (field.type === "select" && field.options) {
          return (
            <Select
              options={field.options}
              placeholder={field.placeholder}
              onChange={onChange}
              defaultValue={value}
            />
          );
        }

        return (
          <Input
            type={field.type}
            id={field.name}
            name={field.name}
            placeholder={field.placeholder}
            value={value}
            onChange={onChange}
          />
        );
      }}
    />
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-white/[0.05] dark:bg-white/[0.03]">
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Default filter row */}
        <div className="flex flex-wrap items-end gap-3">
          {defaultFields.map((field) => (
            <div key={field.name} className="flex-1 min-w-[200px]">
              <Label htmlFor={field.name}>{field.label}</Label>
              {renderField(field)}
            </div>
          ))}

          <div className="flex gap-3">
            <Button type="submit" color="brand">
              Tìm kiếm
            </Button>
            <Button type="button" color="secondary" onClick={handleReset}>
              Đặt lại
            </Button>
            {advancedFields.length > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? (
                  <>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 15l7-7 7 7"
                      />
                    </svg>
                    Thu gọn
                  </>
                ) : (
                  <>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                    Tìm kiếm nâng cao
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Advanced filters - collapsible */}
        {isExpanded && advancedFields.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-white/[0.05]">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {advancedFields.map((field) => (
                <div key={field.name}>
                  <Label htmlFor={field.name}>{field.label}</Label>
                  {renderField(field)}
                </div>
              ))}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
