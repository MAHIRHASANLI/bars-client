// import { ChangeHandler } from "../use_entity_form";

// type Props = {
//   label: string;
//   name: string;
//   value: string;
//   onChange: ChangeHandler;
//   desc?: string;
//   error?: string;
//   rows?: number;
// };

// export default function TextareaField({
//   label,
//   name,
//   value,
//   onChange,
//   desc,
//   error,
//   rows = 4,
// }: Props) {
//   return (
//     <div className="space-y-2">
//       <label
//         htmlFor={name}
//         className="text-sm font-medium text-(--secondary-color) dark:text-gray-300"
//       >
//         {label}
//       </label>

//       <textarea
//         id={name}
//         name={name}
//         value={value}
//         onChange={onChange}
//         rows={rows}
//         aria-invalid={!!error}
//         className={`w-full resize-none rounded-xl border bg-white p-3 text-sm text-gray-800 outline-none transition-all duration-200 dark:bg-white/3 dark:text-white ${
//           error
//             ? "border-red-500 focus:ring-4 focus:ring-red-500/10 dark:border-red-500"
//             : "border-(--line-color) hover:border-(--logo-color)/40 focus:border-(--logo-color) focus:ring-4 focus:ring-(--logo-color)/10 dark:border-gray-800"
//         }`}
//       />

//       {error ? (
//         <p className="text-xs text-red-500">{error}</p>
//       ) : desc ? (
//         <p className="text-xs text-(--secondary-color)">{desc}</p>
//       ) : null}
//     </div>
//   );
// }
"use client";

import { ReactNode, useEffect } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import type { Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import { TableKit } from "@tiptap/extension-table";
import Placeholder from "@tiptap/extension-placeholder";
import {
  LuAlignCenter,
  LuAlignLeft,
  LuAlignRight,
  LuBold,
  LuEraser,
  LuItalic,
  LuLink,
  LuList,
  LuListOrdered,
  LuRedo2,
  LuTable,
  LuUnderline,
  LuUndo2,
} from "react-icons/lu";

type Props = {
  label: string;
  name: string;
  value: string;
  placeholder?:string;
  onChange: (html: string) => void;
  desc?: string;
  error?: string;
  minHeight?: number;
};

type BtnProps = {
  title: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
};
 
const ToolbarButton = ({
  title,
  active,
  disabled,
  onClick,
  children,
}: BtnProps) => (
  <button
    type="button"
    title={title}
    aria-label={title}
    aria-pressed={active}
    disabled={disabled}
    onMouseDown={(e) => e.preventDefault()}
    onClick={onClick}
    className={`flex size-8 cursor-pointer items-center justify-center rounded-md text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
      active
        ? "bg-(--logo-color)/10 text-(--logo-color)"
        : "text-gray-600 hover:bg-(--logo-color)/10 hover:text-(--logo-color) dark:text-gray-300"
    }`}
  >
    {children}
  </button>
);

const Divider = () => (
  <span className="mx-1 h-5 w-px bg-gray-200 dark:bg-gray-700" />
);

const Toolbar = ({ editor }: { editor: Editor }) => {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      link: e.isActive("link"),
      left: e.isActive({ textAlign: "left" }),
      center: e.isActive({ textAlign: "center" }),
      right: e.isActive({ textAlign: "right" }),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link ünvanı", prev ?? "https://");

    if (url === null) return;

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const c = () => editor.chain().focus();

  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b border-gray-200 bg-white p-1.5 dark:border-gray-800 dark:bg-white/5">
      <ToolbarButton title="Geri" disabled={!s.canUndo} onClick={() => c().undo().run()}>
        <LuUndo2 size={16} />
      </ToolbarButton>

      <ToolbarButton title="İrəli" disabled={!s.canRedo} onClick={() => c().redo().run()}>
        <LuRedo2 size={16} />
      </ToolbarButton>

      <Divider />

      <ToolbarButton title="Başlıq" active={s.h2} onClick={() => c().toggleHeading({ level: 2 }).run()}>
        <span className="font-bold">H2</span>
      </ToolbarButton>

      <ToolbarButton title="Alt başlıq" active={s.h3} onClick={() => c().toggleHeading({ level: 3 }).run()}>
        <span className="font-bold">H3</span>
      </ToolbarButton>

      <Divider />

      <ToolbarButton title="Qalın" active={s.bold} onClick={() => c().toggleBold().run()}>
        <LuBold size={16} />
      </ToolbarButton>

      <ToolbarButton title="Maili" active={s.italic} onClick={() => c().toggleItalic().run()}>
        <LuItalic size={16} />
      </ToolbarButton>

      <ToolbarButton title="Altından xətt" active={s.underline} onClick={() => c().toggleUnderline().run()}>
        <LuUnderline size={16} />
      </ToolbarButton>

      <ToolbarButton title="Formatı təmizlə" onClick={() => c().unsetAllMarks().clearNodes().run()}>
        <LuEraser size={16} />
      </ToolbarButton>

      <Divider />

      <ToolbarButton title="Nöqtəli siyahı" active={s.bullet} onClick={() => c().toggleBulletList().run()}>
        <LuList size={16} />
      </ToolbarButton>

      <ToolbarButton title="Nömrəli siyahı" active={s.ordered} onClick={() => c().toggleOrderedList().run()}>
        <LuListOrdered size={16} />
      </ToolbarButton>

      <Divider />

      <ToolbarButton title="Sola" active={s.left} onClick={() => c().setTextAlign("left").run()}>
        <LuAlignLeft size={16} />
      </ToolbarButton>

      <ToolbarButton title="Mərkəzə" active={s.center} onClick={() => c().setTextAlign("center").run()}>
        <LuAlignCenter size={16} />
      </ToolbarButton>

      <ToolbarButton title="Sağa" active={s.right} onClick={() => c().setTextAlign("right").run()}>
        <LuAlignRight size={16} />
      </ToolbarButton>

      <Divider />

      <ToolbarButton title="Link" active={s.link} onClick={setLink}>
        <LuLink size={16} />
      </ToolbarButton>

      <ToolbarButton
        title="Cədvəl əlavə et"
        onClick={() => c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
      >
        <LuTable size={16} />
      </ToolbarButton>
    </div>
  );
};

export default function RichTextField({
  label,
  name,
  value,
  onChange,
  desc,
  error,
  placeholder,
  minHeight = 220,
}: Props) {
  const editor = useEditor({
    immediatelyRender: false,
extensions: [
  StarterKit.configure({ link: { openOnClick: false } }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  TableKit,
  Placeholder.configure({
    placeholder: placeholder || "Mətn daxil edin...",
  }),
],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.isEmpty ? "" : editor.getHTML());
    },
    editorProps: {
      attributes: {
        id: name,
        class: "rich-content px-3 py-3 text-sm text-gray-800 outline-none dark:text-white",
        style: `min-height:${minHeight}px`,
      },
    },
  });

  useEffect(() => {
    if (!editor) return;

    const current = editor.isEmpty ? "" : editor.getHTML();

    if (value !== current) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [value, editor]);

  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="text-sm font-medium text-gray-600 dark:text-gray-300"
      >
        {label}
      </label>

      <div
        className={`overflow-hidden rounded-xl border bg-white text-sm text-gray-800 outline-none transition-all duration-200 dark:bg-white/3 dark:text-white ${
          error
            ? "border-red-500 dark:border-red-500"
            : "border-gray-200 focus-within:border-(--logo-color) dark:border-gray-800"
        }`}
      >
        {editor ? (
          <>
            <Toolbar editor={editor} />
            <EditorContent editor={editor} />
          </>
        ) : (
          <div
            className="animate-pulse bg-white dark:bg-white/5"
            style={{ minHeight }}
          />
        )}
      </div>

      {error ? (
        <p className="text-xs text-red-500">{error}</p>
      ) : desc ? (
        <p className="text-xs text-gray-400">{desc}</p>
      ) : null}
    </div>
  );
}