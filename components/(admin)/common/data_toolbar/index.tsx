import { SubmitEvent } from "react";
import SearchComponent from "../search_component";
import StatusFilterComponent, {
  StatusFilter,
  StatusFilterLabels,
} from "../status_filter";

type Props = {
  search: {
    value: string;
    onChange: (value: string) => void;
    onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
    placeholder?: string;
  };
  filter: {
    value: StatusFilter;
    onChange: (value: StatusFilter) => void;
    labels?: Partial<StatusFilterLabels>;
  };
  resultCount?: number;
};

const DataToolbarComponent = ({ search, filter, resultCount }: Props) => (
  <div className="flex flex-col gap-4 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
    <SearchComponent
      value={search.value}
      onChange={search.onChange}
      onSubmit={search.onSubmit}
      placeholder={search.placeholder}
    />

    <div className="flex flex-wrap items-center gap-3">
      {resultCount !== undefined && (
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {resultCount} nəticə
        </span>
      )}
      <StatusFilterComponent
        value={filter.value}
        onChange={filter.onChange}
        labels={filter.labels}
      />
    </div>
  </div>
);

export default DataToolbarComponent;