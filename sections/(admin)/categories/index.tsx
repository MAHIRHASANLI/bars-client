import TableCategoriesComponent from "@/components/(admin)/categories/table";
import TableContainerComponent from "@/components/(admin)/common/table_container";
import React from "react";

const CategoriesAdminSection = () => {
  return (
    <TableContainerComponent
      title="Məhsul kateqoriyaları"
      desc="Məhsul kateqoriyalarını və alt kateqoriyalarını idarə edin."
    >
      <TableCategoriesComponent />
    </TableContainerComponent>
  );
};

export default CategoriesAdminSection;
// "use client";

// import TableContainerComponent from "@/components/(admin)/common/table_container";
// import DashboardStatsItemComponent from "@/components/(admin)/dashboard/stats/dashboard_stats_item";
// import Link from "next/link";
// import { useMemo, useState } from "react";
// import {
//   HiOutlineCheckCircle,
//   HiOutlineChevronRight,
//   HiOutlineMagnifyingGlass,
//   HiOutlinePencilSquare,
//   HiOutlineRectangleStack,
//   HiOutlineTrash,
//   HiOutlineXCircle,
//   HiOutlineExclamationTriangle,
// } from "react-icons/hi2";
 
// type Category = {
//   id: number;
//   name: string;
//   slug: string;
//   parentId: number | null;
//   productCount: number; // yalnız bu kateqoriyanın öz məhsulları
//   active: boolean;
//   order: number;
// };

// // Nümunə məlumatlar (real API ilə əvəz et)
// const initialData: Category[] = [
//   { id: 1, name: "Qaz avadanlıqları", slug: "qaz-avadanliqlari", parentId: null, productCount: 0, active: true, order: 1 },
//   { id: 2, name: "Qaz sayğacları", slug: "qaz-sayqaclari", parentId: 1, productCount: 4, active: true, order: 1 },
//   { id: 3, name: "Qaz tənzimləyiciləri", slug: "qaz-tenzimleyicileri", parentId: 1, productCount: 2, active: true, order: 2 },
//   { id: 4, name: "Qaz detektorları", slug: "qaz-detektorlari", parentId: 1, productCount: 2, active: false, order: 3 },
//   { id: 5, name: "Su avadanlıqları", slug: "su-avadanliqlari", parentId: null, productCount: 3, active: true, order: 2 },
//   { id: 6, name: "Su sayğacları", slug: "su-sayqaclari", parentId: 5, productCount: 7, active: true, order: 1 },
//   { id: 7, name: "Nasoslar", slug: "nasoslar", parentId: 5, productCount: 5, active: true, order: 2 },
//   { id: 8, name: "Tikinti materialları", slug: "tikinti-materiallari", parentId: null, productCount: 6, active: true, order: 3 },
//   { id: 9, name: "Boru və fitinqlər", slug: "boru-ve-fitinqler", parentId: 8, productCount: 9, active: true, order: 1 },
//   { id: 10, name: "İzolyasiya", slug: "izolyasiya", parentId: 8, productCount: 5, active: false, order: 2 },
//   { id: 11, name: "Alətlər", slug: "aletler", parentId: null, productCount: 11, active: true, order: 4 },
//   { id: 12, name: "Digər", slug: "diger", parentId: null, productCount: 1, active: false, order: 5 },
// ];

// type Filter = "all" | "active" | "passive";

// const filters: { key: Filter; label: string }[] = [
//   { key: "all", label: "Hamısı" },
//   { key: "active", label: "Aktiv" },
//   { key: "passive", label: "Passiv" },
// ];

// const CategoriesSection = () => {
//   const [categories, setCategories] = useState<Category[]>(initialData);
//   const [expanded, setExpanded] = useState<Set<number>>(new Set([1]));
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState<Filter>("all");
//   const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

//   const byId = useMemo(
//     () => new Map(categories.map((c) => [c.id, c])),
//     [categories]
//   );

//   const childrenOf = (id: number) =>
//     categories
//       .filter((c) => c.parentId === id)
//       .sort((a, b) => a.order - b.order);

//   // Ana kateqoriyanın cəmi = öz məhsulları + alt kateqoriyaların məhsulları
//   const totalProducts = (c: Category) =>
//     c.productCount +
//     categories
//       .filter((x) => x.parentId === c.id)
//       .reduce((sum, x) => sum + x.productCount, 0);

//   const stats = useMemo(() => {
//     const active = categories.filter((c) => c.active).length;
//     return {
//       total: categories.length,
//       active,
//       passive: categories.length - active,
//     };
//   }, [categories]);

//   const matchesFilter = (c: Category) =>
//     filter === "all" || (filter === "active" ? c.active : !c.active);

//   // Axtarış varsa düz siyahı, yoxdursa ağac
//   const rows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     if (q) {
//       return categories
//         .filter(
//           (c) =>
//             matchesFilter(c) &&
//             (c.name.toLowerCase().includes(q) ||
//               c.slug.toLowerCase().includes(q))
//         )
//         .sort((a, b) => a.order - b.order)
//         .map((c) => ({ category: c, level: 0 }));
//     }

//     const result: { category: Category; level: number }[] = [];
//     const roots = categories
//       .filter((c) => c.parentId === null)
//       .sort((a, b) => a.order - b.order);

//     for (const root of roots) {
//       const kids = childrenOf(root.id).filter(matchesFilter);
//       if (!matchesFilter(root) && kids.length === 0) continue;

//       result.push({ category: root, level: 0 });
//       if (expanded.has(root.id)) {
//         kids.forEach((kid) => result.push({ category: kid, level: 1 }));
//       }
//     }
//     return result;
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [categories, expanded, search, filter]);

//   const toggleExpand = (id: number) =>
//     setExpanded((prev) => {
//       const next = new Set(prev);
//       if (next.has(id)) next.delete(id);
//       else next.add(id);
//       return next;
//     });

//   const toggleStatus = (id: number) => {
//     // TODO: API sorğusu
//     setCategories((prev) =>
//       prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
//     );
//   };

//   const confirmDelete = () => {
//     if (!deleteTarget) return;
//     // TODO: API sorğusu
//     setCategories((prev) =>
//       prev.filter(
//         (c) => c.id !== deleteTarget.id && c.parentId !== deleteTarget.id
//       )
//     );
//     setDeleteTarget(null);
//   };

//   return (
//     <div className="p-4 lg:p-6">
//       {/* Statistika kartları */}
//       <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
//         <DashboardStatsItemComponent
//           title="Ümumi kateqoriya"
//           value={String(stats.total)}
//           icon={HiOutlineRectangleStack}
//           note="Ana və alt kateqoriyalar"
//         />
//         <DashboardStatsItemComponent
//           title="Aktiv"
//           value={String(stats.active)}
//           icon={HiOutlineCheckCircle}
//           note="Saytda görünür"
//         />
//         <DashboardStatsItemComponent
//           title="Passiv"
//           value={String(stats.passive)}
//           icon={HiOutlineXCircle}
//           note="Gizlədilib"
//         />
//       </div>

//       <TableContainerComponent
//         className="mt-6"
//         title="Kateqoriya siyahısı"
//         desc="Məhsulların aid olduğu kateqoriyalar və alt kateqoriyalar"
//         addLabel="Yeni kateqoriya"
//       >
//         {/* Axtarış + filter */}
//         <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//           <div className="group flex h-11 w-full items-center gap-3 rounded-xl border border-[#e4e7ec] px-4 text-[#667085] transition-all duration-200 focus-within:border-(--logo-color) focus-within:text-(--logo-color) focus-within:ring-4 focus-within:ring-(--logo-color)/10 hover:border-(--logo-color)/40 lg:max-w-sm dark:border-gray-800 dark:text-gray-400">
//             <HiOutlineMagnifyingGlass size={20} className="shrink-0" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Kateqoriya axtar..."
//               className="h-full w-full bg-transparent text-sm text-[#1d2939] outline-none placeholder:text-[#98a2b3] dark:text-white"
//             />
//           </div>

//           <div className="flex items-center gap-3">
//             <span className="text-sm text-[#667085] dark:text-gray-400">
//               {rows.length} nəticə
//             </span>
//             <div className="flex rounded-xl border border-[#e4e7ec] p-1 dark:border-gray-800">
//               {filters.map((f) => (
//                 <button
//                   key={f.key}
//                   type="button"
//                   onClick={() => setFilter(f.key)}
//                   className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
//                     filter === f.key
//                       ? "bg-[#ecf3ff] text-(--logo-color) dark:bg-gray-800"
//                       : "text-[#667085] hover:text-(--logo-color) dark:text-gray-400"
//                   }`}
//                 >
//                   {f.label}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Cədvəl */}
//         <div className="overflow-x-auto rounded-xl border border-[#e4e7ec] dark:border-gray-800">
//           <table className="w-full min-w-[820px] text-left text-sm">
//             <thead className="bg-[#f9fafb] text-xs uppercase text-[#667085] dark:bg-white/5 dark:text-gray-400">
//               <tr>
//                 <th className="px-4 py-3 font-medium">Sıra</th>
//                 <th className="px-4 py-3 font-medium">Kateqoriya</th>
//                 <th className="px-4 py-3 font-medium">Slug</th>
//                 <th className="px-4 py-3 font-medium">Ana kateqoriya</th>
//                 <th className="px-4 py-3 font-medium">Məhsul sayı</th>
//                 <th className="px-4 py-3 font-medium">Status</th>
//                 <th className="px-4 py-3 text-right font-medium">Əməliyyat</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-[#f2f4f7] dark:divide-gray-800">
//               {rows.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="px-4 py-12 text-center text-[#667085] dark:text-gray-400"
//                   >
//                     Kateqoriya tapılmadı.
//                   </td>
//                 </tr>
//               )}

//               {rows.map(({ category: c, level }) => {
//                 const kids = childrenOf(c.id);
//                 const hasKids = kids.length > 0;
//                 const isOpen = expanded.has(c.id);
//                 const parent = c.parentId ? byId.get(c.parentId) : null;

//                 return (
//                   <tr
//                     key={c.id}
//                     className="group transition-colors duration-200 hover:bg-[#ecf3ff]/50 dark:hover:bg-white/5"
//                   >
//                     <td className="px-4 py-3 text-[#667085] dark:text-gray-400">
//                       {c.order}
//                     </td>

//                     {/* Kateqoriya (ağac) */}
//                     <td className="px-4 py-3">
//                       <div
//                         className="flex items-center gap-3"
//                         style={{ paddingLeft: level * 28 }}
//                       >
//                         {hasKids && !search ? (
//                           <button
//                             type="button"
//                             onClick={() => toggleExpand(c.id)}
//                             aria-label={isOpen ? "Bağla" : "Aç"}
//                             aria-expanded={isOpen}
//                             className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#667085] transition-colors hover:bg-[#ecf3ff] hover:text-(--logo-color) dark:hover:bg-gray-800"
//                           >
//                             <HiOutlineChevronRight
//                               size={16}
//                               className={`transition-transform duration-300 ${
//                                 isOpen ? "rotate-90" : ""
//                               }`}
//                             />
//                           </button>
//                         ) : (
//                           <span className="size-6 shrink-0" />
//                         )}

//                         <span
//                           className={`flex size-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-105 ${
//                             level === 0
//                               ? "bg-[#ecf3ff] text-(--logo-color)"
//                               : "bg-[#f2f4f7] text-[#667085] dark:bg-gray-800"
//                           }`}
//                         >
//                           <HiOutlineRectangleStack size={20} />
//                         </span>

//                         <div className="min-w-0">
//                           <p
//                             className={`truncate text-[#1d2939] dark:text-white ${
//                               level === 0 ? "font-semibold" : "font-medium"
//                             }`}
//                           >
//                             {c.name}
//                           </p>
//                           {hasKids && (
//                             <p className="text-xs text-[#98a2b3]">
//                               {kids.length} alt kateqoriya
//                             </p>
//                           )}
//                         </div>
//                       </div>
//                     </td>

//                     <td className="px-4 py-3 text-[#667085] dark:text-gray-400">
//                       /{c.slug}
//                     </td>

//                     <td className="px-4 py-3 text-[#667085] dark:text-gray-400">
//                       {parent ? parent.name : "—"}
//                     </td>

//                     <td className="px-4 py-3">
//                       <span className="rounded-full bg-[#f2f4f7] px-2.5 py-1 text-xs font-medium text-[#344054] dark:bg-gray-800 dark:text-gray-300">
//                         {totalProducts(c)} məhsul
//                       </span>
//                     </td>

//                     {/* Status (klikləyəndə dəyişir) */}
//                     <td className="px-4 py-3">
//                       <button
//                         type="button"
//                         onClick={() => toggleStatus(c.id)}
//                         title="Statusu dəyiş"
//                         className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-200 hover:scale-105 ${
//                           c.active
//                             ? "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
//                             : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
//                         }`}
//                       >
//                         {c.active ? "Aktiv" : "Passiv"}
//                       </button>
//                     </td>

//                     {/* Əməliyyatlar */}
//                     <td className="px-4 py-3">
//                       <div className="flex justify-end gap-2">
//                         <Link
//                           href={`/admin/categories/edit/${c.id}`}
//                           aria-label="Redaktə et"
//                           className="flex size-9 items-center justify-center rounded-lg border border-[#e4e7ec] text-[#667085] transition-all duration-200 hover:-translate-y-0.5 hover:border-(--logo-color)/40 hover:bg-[#ecf3ff] hover:text-(--logo-color) dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-800"
//                         >
//                           <HiOutlinePencilSquare size={18} />
//                         </Link>
//                         <button
//                           type="button"
//                           onClick={() => setDeleteTarget(c)}
//                           aria-label="Sil"
//                           className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-[#e4e7ec] text-[#667085] transition-all duration-200 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-gray-800 dark:text-gray-400 dark:hover:bg-red-500/10"
//                         >
//                           <HiOutlineTrash size={18} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </TableContainerComponent>

//       {/* Silmə təsdiqi */}
//       {deleteTarget && (
//         <div
//           className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4"
//           onClick={() => setDeleteTarget(null)}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-md rounded-2xl border border-[#e4e7ec] bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-gray-900"
//           >
//             <div className="flex size-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10">
//               <HiOutlineExclamationTriangle size={26} />
//             </div>
//             <h3 className="mt-4 text-lg font-semibold text-[#1d2939] dark:text-white">
//               Kateqoriyanı sil
//             </h3>
//             <p className="mt-2 text-sm text-[#667085] dark:text-gray-400">
//               <b>{deleteTarget.name}</b> kateqoriyasını silmək istədiyinə əminsən?
//               {childrenOf(deleteTarget.id).length > 0 &&
//                 " Onun alt kateqoriyaları da silinəcək."}
//             </p>
//             <div className="mt-6 flex justify-end gap-3">
//               <button
//                 type="button"
//                 onClick={() => setDeleteTarget(null)}
//                 className="h-11 cursor-pointer rounded-xl border border-[#e4e7ec] px-5 text-sm font-medium text-[#344054] transition-colors hover:bg-gray-100 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-800"
//               >
//                 Ləğv et
//               </button>
//               <button
//                 type="button"
//                 onClick={confirmDelete}
//                 className="h-11 cursor-pointer rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30"
//               >
//                 Sil
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CategoriesSection;   