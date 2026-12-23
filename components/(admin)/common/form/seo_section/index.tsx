import FormField from "../form_field";
import FormBlock from "../form_block";
import TextareaField from "../textarea_field";
import { ChangeHandler } from "../use_entity_form";

export type SeoFields = {
  metaTitle?: string | null;
  metaDescription?: string | null;
};

type Props = { values: SeoFields; onChange: ChangeHandler };

export default function SeoSection({ values, onChange }: Props) {
  return (
    <FormBlock title="SEO məlumatları">
      <FormField
        label="SEO başlığı"
        name="metaTitle"
        value={values.metaTitle ?? ""}
        onChange={onChange}
        placeholder="Məsələn: BARS Qaz Tənzimləyicisi – Keyfiyyətli Qaz Avadanlığı"
        desc="Google axtarış nəticələrində görünə biləcək məhsul başlığı. Tövsiyə olunan uzunluq: 50–60 simvol."
      />
      <TextareaField
        label="SEO açıqlaması"
        name="metaDescription"
        value={values.metaDescription ?? ""}
        onChange={onChange}
        placeholder="Məhsul haqqında Google axtarış nəticələrində görünəcək qısa açıqlama..."
        desc="Google axtarış nəticələrində görünə biləcək məhsul açıqlaması. Tövsiyə olunan uzunluq: 150–160 simvol."
      />
    </FormBlock>
  );
}
