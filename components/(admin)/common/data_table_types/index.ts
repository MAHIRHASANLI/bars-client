import { ReactNode } from "react";


export type DataTableColumn<T> = {
  key: string;
  title: string;
  render: (item: T) => ReactNode;
  className?: string;
};