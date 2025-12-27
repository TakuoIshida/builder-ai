import Navigation from "@/components/Navigation";
import CSVUploadForm from "@/components/CSVUploadForm";

export default function Upload() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <div className="pt-20">
        <CSVUploadForm />
      </div>
    </div>
  );
}
