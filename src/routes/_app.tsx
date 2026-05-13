import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AITutorWidget } from "@/components/AITutorWidget";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <div className="min-h-screen flex w-full">
      <AppSidebar />
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
      <AITutorWidget />
    </div>
  );
}
