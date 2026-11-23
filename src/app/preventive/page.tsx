import { Shell } from '@/src/components/layout/Shell';
import { PreventiveView } from '@/src/components/preventive/PreventiveView';
import { PreventiveWorkOrdersPanel } from '@/src/components/preventive/PreventiveWorkOrdersPanel';

export default function PreventivePage() {
  return (
    <Shell>
      <PreventiveView />
      <div className="mt-8">
        <PreventiveWorkOrdersPanel />
      </div>
    </Shell>
  );
}