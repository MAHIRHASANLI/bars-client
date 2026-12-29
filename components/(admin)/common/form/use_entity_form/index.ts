
"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { z } from "zod";

export type ChangeHandler = (
  e: ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >,
) => void;

export type FormMessage = {
  type: "success" | "error";
  text: string;
} | null;

type FormErrors = Record<string, string>;

export function useEntityForm<T extends object>(
  initial: T,
  onSave: (values: T) => Promise<void> | void,
  schema?: z.ZodType,
) {
  const [values, setValues] = useState<T>(initial);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<FormMessage>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange: ChangeHandler = (e) => {
    const { name, value, type } = e.target;

    const newValue =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : type === "number"
          ? value === ""
            ? ""
            : Number(value)
          : value;

    setValues((prev) => ({
      ...prev,
      [name]: newValue,
    }) as T);

    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  };

  const setField = <K extends keyof T>(key: K, value: T[K]) => {
    // console.log("SET FIELD:", key, value);

    setValues((prev) => ({ ...prev, [key]: value }));

    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[String(key)];
      return updated;
    });
  };
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage(null);
    setErrors({});

    if (schema) {
      const result = schema.safeParse(values);

      if (!result.success) {
        const validationErrors: FormErrors = {};

        result.error.issues.forEach((issue) => {
          const field = String(issue.path[0] ?? "form");

          if (!validationErrors[field]) {
            validationErrors[field] = issue.message;
          }
        });
        if (!result.success) {
          console.table(
            result.error.issues.map((i) => ({
              field: i.path.join("."),
              message: i.message,
              code: i.code,
            })),
          );
          console.log("values:", values);
        }
        setErrors(validationErrors);
        return;
      }
    }

    try {
      setLoading(true);
      await onSave(values);
      setMessage({
        type: "success",
        text: "Dəyişikliklər yadda saxlandı.",
      });
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Xəta baş verdi.",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    values,
    handleChange,
    setField,
    handleSubmit,
    loading,
    message,
    errors,
  };
}
