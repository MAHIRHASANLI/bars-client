import FormField from "../form_field";
import FormBlock from "../form_block";
import { ChangeHandler } from "../use_entity_form";

 

type Props = {
  order?: number | null;
  createdAt?: string;
  isPublished: boolean;
  publishLabel?: string;
  onChange: ChangeHandler;
  onPublishChange: (value: boolean) => void;
};

export default function MetaSection({
  order,
  createdAt,
  isPublished,
  publishLabel = "Dərc edilib",
  onChange,
  onPublishChange,
}: Props) {
  return (
    <FormBlock title="Əlavə məlumatlar">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Sıralama nömrəsi" name="order" type="number" value={order ?? ""} onChange={onChange} />
        {createdAt && (
          <FormField
            label="Yaradılma tarixi"
            name="createdAt"
            value={new Date(createdAt).toLocaleDateString("az-AZ")}
            onChange={() => {}}
            // readOnly
          />
        )}
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-gray-700 dark:text-gray-300">
        <input
          type="checkbox"
          checked={isPublished}
          onChange={(e) => onPublishChange(e.target.checked)}
          className="size-4 accent-(--logo-color)"
        />
        {publishLabel}
      </label>
    </FormBlock>
  );
}