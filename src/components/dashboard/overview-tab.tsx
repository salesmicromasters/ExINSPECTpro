import { StatCards } from "./stats-cards";
import { ComplianceChart } from "./compliance-chart";
import { RecentAlerts } from "./recent-alerts";
import { ComplianceAnalysisTool } from "./compliance-analysis-tool";

export function OverviewTab() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-3">
        <StatCards />
      </div>
      <div className="lg:col-span-2">
        <ComplianceAnalysisTool />
      </div>
      <div className="lg:col-span-1">
        <ComplianceChart />
      </div>
      <div className="lg:col-span-3">
        <RecentAlerts />
      </div>
    </div>
  );
}
