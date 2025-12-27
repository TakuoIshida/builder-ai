import Navigation from "@/components/Navigation";
import EmissionFactorsList from "@/components/EmissionFactorsList";
import SupplyPlansList from "@/components/SupplyPlansList";
import CSVUploadForm from "@/components/CSVUploadForm";
import { BarChart3, Zap, TrendingUp } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-emerald-50 border-b border-slate-200">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-200 bg-emerald-50 mb-6">
              <div className="w-2 h-2 rounded-full bg-emerald-600" />
              <span className="text-sm font-semibold text-emerald-700">
                排出係数管理システム
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4 leading-tight">
              環境省排出係数の一元管理
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              排出係数と供給プランの紐付け理由を記録し、ガバナンスと効率性を実現します。
            </p>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <BarChart3 className="w-8 h-8 text-emerald-600 mb-3" />
                <p className="text-sm text-slate-600 mb-1">登録済み係数</p>
                <p className="text-3xl font-bold text-slate-900">2,408</p>
              </div>
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <Zap className="w-8 h-8 text-emerald-600 mb-3" />
                <p className="text-sm text-slate-600 mb-1">紐づくプラン</p>
                <p className="text-3xl font-bold text-slate-900">347</p>
              </div>
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <TrendingUp className="w-8 h-8 text-emerald-600 mb-3" />
                <p className="text-sm text-slate-600 mb-1">記録済みメモ</p>
                <p className="text-3xl font-bold text-slate-900">1,256</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emission Factors Section */}
      <EmissionFactorsList />

      {/* Supply Plans Section */}
      <SupplyPlansList />

      {/* CSV Upload Section */}
      <CSVUploadForm />

      {/* Help Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                排出係数の登録
              </h3>
              <p className="text-slate-600 text-sm">
                環境省のCSVファイルをアップロードして、排出係数を一括登録します。年度を選択してファイルを選択するだけです。
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                プランとの紐付け
              </h3>
              <p className="text-slate-600 text-sm">
                排出係数と電力会社の供給プランを紐付けます。紐付け理由をメモして、意思決定の経緯を記録します。
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                変更管理と監査
              </h3>
              <p className="text-slate-600 text-sm">
                すべての登録・更新・削除の理由と時系列を管理。影響範囲の確認も可能です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="container mx-auto text-center text-sm text-slate-400">
          <p>&copy; 2024 排出係数管理システム. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
