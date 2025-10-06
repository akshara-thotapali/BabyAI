import { PageHeader } from '@/components/page-header';
import { CaregiverManager } from '@/components/settings/caregiver-manager';

export default function SettingsPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title="Settings"
        description="Manage your account, profiles, and sharing."
      />

      <div className="max-w-2xl mx-auto">
        <CaregiverManager />
      </div>
    </div>
  );
}
