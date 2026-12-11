
import AdminProviderLayoutComponent from "@/components/(admin)/admin_provider_layout";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminProviderLayoutComponent>{children}</AdminProviderLayoutComponent>
  );
}
