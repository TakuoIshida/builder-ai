import Navigation from "@/components/Navigation";
import EmissionFactorsList from "@/components/EmissionFactorsList";

export default function Factors() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <div className="pt-20">
        <EmissionFactorsList />
      </div>
    </div>
  );
}
