import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import Sandbox from '@/modules/sandbox/Sandbox';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/sandbox/')({
  component: SandboxPage,
});

function SandboxPage() {
  return (
    <ProtectedRoute
      requireAdmin={true}
      redirectTo='/'>
      <Sandbox />
    </ProtectedRoute>
  );
}
