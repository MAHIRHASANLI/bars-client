import ButtonAdminComponent from "../../button";
import { FormMessage } from "../use_entity_form";

type Props = {
  loading: boolean;
  message: FormMessage;
};

export default function FormActions({ loading, message }: Props) {
  return (
    <div className="space-y-4 border-t border-gray-100 pt-5 dark:border-gray-800 flex justify-between">

      <ButtonAdminComponent
        type="submit"
        loading={loading}
        disabled={loading}
        >
        {loading ? "Saxlanılır..." : "Dəyişiklikləri yadda saxla"}
      </ButtonAdminComponent>
          {message && (
            <p
              role={message.type === "error" ? "alert" : "status"}
              className={`rounded-xl px-4 py-3 text-sm ${
                message.type === "error"
                  ? "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                  : "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
              }`}
            >
              {message.text}
            </p>
          )}
    </div>
  );
}