"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  HiOutlineArrowPath,
  HiOutlinePhoto,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi2";

import FormBlock from "../form_block";
import FormField from "../form_field";
import { getImageUrl } from "@/utils/image_url";

export type ImageItem = {
  id?: number;
  imageUrl: string;
  altText: string;
  file?: File;
};

type Props<T extends ImageItem> = {
  title?: string;
  images?: T[];
  fallbackAlt?: string;
  error?: string;
  max?: number;
  onChange: (images: T[]) => void;
};

// Yalnız yeni seçilmiş (blob) şəkillərin yaddaşını azad edir
const release = (image: ImageItem) => {
  if (image.file) URL.revokeObjectURL(image.imageUrl);
};

const iconBtn =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-2 py-2 text-xs transition-colors";

export default function ImageAltSection<T extends ImageItem>({
  title = "Şəkillər",
  images = [],
  fallbackAlt = "",
  error,
  max = 10,
  onChange,
}: Props<T>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const replaceIndex = useRef<number | null>(null);

  // index verilərsə həmin şəkli dəyişir, null olarsa yeni şəkil əlavə edir
  const openPicker = (index: number | null) => {
    replaceIndex.current = index;
    if (inputRef.current) {
      inputRef.current.multiple = index === null && max > 1;
      inputRef.current.click();
    }
  };

  const handleFiles = (files: FileList | null) => {
    const selected = Array.from(files ?? []).filter((f) =>
      f.type.startsWith("image/"),
    );
    const index = replaceIndex.current;

    replaceIndex.current = null;
    if (inputRef.current) inputRef.current.value = "";
    if (selected.length === 0) return;

    if (index !== null) {
      release(images[index]);
      onChange(
        images.map((img, i) =>
          i === index
            ? {
                ...img,
                imageUrl: URL.createObjectURL(selected[0]),
                file: selected[0],
              }
            : img,
        ),
      );
      return;
    }

    const added = selected.slice(0, max - images.length).map((file) => ({
      imageUrl: URL.createObjectURL(file),
      altText: fallbackAlt,
      file,
    })) as T[];

    onChange([...images, ...added]);
  };

  const handleDelete = (index: number) => {
    release(images[index]);
    onChange(images.filter((_, i) => i !== index));
  };

  const handleAltChange = (index: number, altText: string) =>
    onChange(images.map((img, i) => (i === index ? { ...img, altText } : img)));

  return (
    <FormBlock title={title}>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((image, index) => (
          <div
            key={image.id ?? image.imageUrl}
            className="flex flex-col gap-3 rounded-xl border border-(--line-color) p-3 dark:border-gray-800"
          >
            <div className="relative aspect-square overflow-hidden rounded-lg bg-(--img-bg-color) dark:bg-gray-900">
              <Image
                src={getImageUrl(image.imageUrl)}
                alt={image.altText || fallbackAlt}
                fill
                unoptimized
                className="object-contain p-2"
              />
            </div>

            <FormField
              label="Alt Text"
              name={`image_${index}`}
              value={image.altText}
              onChange={(e) => handleAltChange(index, e.target.value)}
            />

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => openPicker(index)}
                className={`${iconBtn} flex-1 border-(--line-color) text-(--secondary-color) hover:border-(--logo-color)/40 hover:bg-(--logo-color)/10 hover:text-(--logo-color) dark:border-gray-700 dark:hover:bg-gray-800`}
              >
                <HiOutlineArrowPath size={16} />
                Dəyiş
              </button>

              <button
                type="button"
                onClick={() => handleDelete(index)}
                aria-label="Şəkli sil"
                className={`${iconBtn} border-red-200 text-red-500 hover:bg-red-50 dark:border-red-500/30 dark:hover:bg-red-500/10`}
              >
                <HiOutlineTrash size={16} />
              </button>
            </div>
          </div>
        ))}

        {images.length < max && (
          <button
            type="button"
            onClick={() => openPicker(null)}
            className="flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-(--line-color) text-(--secondary-color) transition-colors hover:border-(--logo-color) hover:text-(--logo-color) dark:border-gray-700"
          >
            <HiOutlinePlus size={28} />
            <span className="text-sm font-medium">Şəkil əlavə et</span>
            <HiOutlinePhoto size={20} />
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </FormBlock>
  );
}
