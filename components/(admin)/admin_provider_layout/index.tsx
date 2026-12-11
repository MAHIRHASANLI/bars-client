"use client";

import { useState } from "react";
import NavbarComponent from "../navbar_component";
import SidebarComponent from "../sidebar_component";

const AdminProviderLayoutComponent = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    // Desktop-da yığır/açır, mobildə üstdən açır
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setCollapsed((value) => !value);
    } else {
      setMobileOpen(true);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f9fafb] dark:bg-gray-950">
      {/* Sidebar-dan kənara klik edəndə bağlanır */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[60] cursor-pointer bg-black/50 lg:hidden"
        />
      )}

      <SidebarComponent
        collapsed={collapsed && !mobileOpen}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <NavbarComponent onToggleSidebar={toggleSidebar} />
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
};

export default AdminProviderLayoutComponent;