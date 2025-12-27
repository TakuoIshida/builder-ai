import Navigation from "@/components/Navigation";
import SupplyPlansList from "@/components/SupplyPlansList";

export default function Plans() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <div className="pt-20">
        <SupplyPlansList />
      </div>
    </div>
  );
}
