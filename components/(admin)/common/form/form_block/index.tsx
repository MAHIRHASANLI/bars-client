import { ReactNode } from "react";
import FormSectionHeading from "@/components/shared/headings/form_section_heading";

type Props = { title: string; children: ReactNode };

export default function FormBlock({ title, children }: Props) {
  return (
    <section className="space-y-5 border-t border-gray-100 pt-6 first:border-t-0 first:pt-0 dark:border-gray-800">
      <FormSectionHeading title={title} />  
      {children} 
    </section>
  );
}