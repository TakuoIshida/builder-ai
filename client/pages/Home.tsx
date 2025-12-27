import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { BarChart3, Zap, TrendingUp, ArrowRight } from "lucide-react";

export default function Home() {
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
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg border border-slate-200 p-8 hover:shadow-lg transition">
              <BarChart3 className="w-8 h-8 text-emerald-600 mb-3" />
              <p className="text-sm text-slate-600 mb-1">登録済み係数</p>
              <p className="text-4xl font-bold text-slate-900 mb-4">2,408</p>
              <Link
                to="/factors"
                className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition"
              >
                管理する <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 p-8 hover:shadow-lg transition">
              <Zap className="w-8 h-8 text-emerald-600 mb-3" />
              <p className="text-sm text-slate-600 mb-1">紐づくプラン</p>
              <p className="text-4xl font-bold text-slate-900 mb-4">347</p>
              <Link
                to="/plans"
                className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition"
              >
                確認する <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 p-8 hover:shadow-lg transition">
              <TrendingUp className="w-8 h-8 text-emerald-600 mb-3" />
              <p className="text-sm text-slate-600 mb-1">記録済みメモ</p>
              <p className="text-4xl font-bold text-slate-900 mb-4">1,256</p>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition"
              >
                アップロード <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            主な機能
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-lg border border-slate-200 hover:border-emerald-300 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                排出係数管理
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                環境省が開示する排出係数をCSVファイルで一括登録・管理します。
              </p>
              <Link
                to="/factors"
                className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm"
              >
                詳細を見る →
              </Link>
            </div>

            <div className="p-8 rounded-lg border border-slate-200 hover:border-emerald-300 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                供給プラン紐付け
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                電力会社の供給プランを排出係数と紐付け、理由を記録します。
              </p>
              <Link
                to="/plans"
                className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm"
              >
                詳細を見る →
              </Link>
            </div>

            <div className="p-8 rounded-lg border border-slate-200 hover:border-emerald-300 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                監査・変更管理
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                すべての登録・更新・削除の理由と時系列を管理・監査します。
              </p>
              <Link
                to="/upload"
                className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm"
              >
                詳細を見る →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-white">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              クイックスタート
            </h2>
            <p className="text-slate-600 mb-8">
              データのアップロードから管理まで、3ステップで始められます。
            </p>
            <div className="bg-white rounded-lg border border-slate-200 p-8">
              <ol className="space-y-6 text-left">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                    1
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      データをアップロード
                    </p>
                    <p className="text-slate-600 text-sm mt-1">
                      <Link
                        to="/upload"
                        className="text-emerald-600 hover:text-emerald-700 font-semibold"
                      >
                        アップロード画面
                      </Link>
                      から環境省のCSVファイルをアップロード
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                    2
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      係数を確認・管理
                    </p>
                    <p className="text-slate-600 text-sm mt-1">
                      <Link
                        to="/factors"
                        className="text-emerald-600 hover:text-emerald-700 font-semibold"
                      >
                        係数一覧
                      </Link>
                      で登録されたデータを検索・確認
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      プランと紐付け
                    </p>
                    <p className="text-slate-600 text-sm mt-1">
                      <Link
                        to="/plans"
                        className="text-emerald-600 hover:text-emerald-700 font-semibold"
                      >
                        供給プラン
                      </Link>
                      から係数と紐付け、理由を記録
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white border-t border-slate-200">
        <div className="container mx-auto text-center text-sm text-slate-400">
          <p>&copy; 2024 排出係数管理システム. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
