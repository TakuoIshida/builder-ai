import { useState, useMemo } from "react";
import { Search, ChevronRight, Edit2, Trash2 } from "lucide-react";

interface LinkedFactor {
  id: string;
  year: number;
  moeMenu: string;
  basicFactor: number;
  adjustedFactor: number;
  linkingReason: string;
  linkedAt: string;
}

interface SupplyPlan {
  id: string;
  planName: string;
  companyName: string;
  registrationId: string;
  linkedFactors: LinkedFactor[];
  createdAt: string;
  updatedAt: string;
}

export default function SupplyPlansList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<SupplyPlan | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Mock data - replace with actual API call
  const [plans] = useState<SupplyPlan[]>([
    {
      id: "P001",
      planName: "従量電灯B",
      companyName: "東京電力",
      registrationId: "0001",
      linkedFactors: [
        {
          id: "LF001",
          year: 2024,
          moeMenu: "火力発電（LNG）",
          basicFactor: 0.467,
          adjustedFactor: 0.451,
          linkingReason: "2024年度のMOE開示データに基づいて新規登録",
          linkedAt: "2024-01-15T10:30:00Z",
        },
        {
          id: "LF002",
          year: 2023,
          moeMenu: "火力発電（LNG）",
          basicFactor: 0.485,
          adjustedFactor: 0.470,
          linkingReason: "2023年度のMOE開示データ",
          linkedAt: "2023-01-20T09:15:00Z",
        },
      ],
      createdAt: "2023-01-20T09:15:00Z",
      updatedAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "P002",
      planName: "低圧電力",
      companyName: "東京電力",
      registrationId: "0002",
      linkedFactors: [
        {
          id: "LF003",
          year: 2024,
          moeMenu: "火力発電（LNG）",
          basicFactor: 0.467,
          adjustedFactor: 0.451,
          linkingReason: "2024年度のMOE開示データに基づいて新規登録",
          linkedAt: "2024-01-15T10:30:00Z",
        },
      ],
      createdAt: "2023-01-20T09:15:00Z",
      updatedAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "P003",
      planName: "再エネプラン",
      companyName: "新電力A",
      registrationId: "0003",
      linkedFactors: [
        {
          id: "LF004",
          year: 2024,
          moeMenu: "再生可能エネルギー",
          basicFactor: 0.0,
          adjustedFactor: 0.0,
          linkingReason:
            "再生可能エネルギー100%のプランのため係数は0に設定。CSリクエストに基づき登録",
          linkedAt: "2024-01-15T10:30:00Z",
        },
      ],
      createdAt: "2023-06-10T14:20:00Z",
      updatedAt: "2024-01-15T10:30:00Z",
    },
  ]);

  const filteredData = useMemo(() => {
    return plans.filter((plan) => {
      const matchesSearch =
        plan.planName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.registrationId.includes(searchTerm);
      return matchesSearch;
    });
  }, [plans, searchTerm]);

  const paginatedData = useMemo(() => {
    const itemsPerPage = 20;
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / 20);

  if (selectedPlan) {
    return (
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen">
        <div className="container mx-auto">
          <button
            onClick={() => setSelectedPlan(null)}
            className="mb-6 text-slate-600 hover:text-slate-900 font-medium transition flex items-center gap-1"
          >
            ← 戻る
          </button>

          <div className="bg-white rounded-lg border border-slate-200 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {selectedPlan.planName}
            </h2>
            <p className="text-slate-600 mb-6">
              {selectedPlan.companyName} (登録番号: {selectedPlan.registrationId})
            </p>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                年度別紐づく係数
              </h3>
              <div className="space-y-4">
                {selectedPlan.linkedFactors.sort(
                  (a, b) => b.year - a.year
                ).map((factor) => (
                  <div
                    key={factor.id}
                    className="border border-slate-200 rounded-lg p-4 hover:border-emerald-300 transition"
                  >
                    <div className="grid md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                          年度
                        </p>
                        <p className="text-lg font-semibold text-slate-900">
                          {factor.year}年度
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                          係数メニュー
                        </p>
                        <p className="font-medium text-slate-900">
                          {factor.moeMenu}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                          係数値
                        </p>
                        <p className="text-slate-900">
                          <span className="font-semibold">
                            {factor.adjustedFactor.toFixed(6)}
                          </span>
                          <span className="text-xs text-slate-500 ml-1">
                            (基礎: {factor.basicFactor.toFixed(6)})
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 pt-3 mt-3">
                      <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
                        紐付き理由
                      </p>
                      <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded">
                        {factor.linkingReason}
                      </p>
                      <p className="text-xs text-slate-500 mt-2">
                        紐付け日: {new Date(factor.linkedAt).toLocaleString("ja-JP")}
                      </p>
                    </div>

                    <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                      <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded transition">
                        <Edit2 className="w-4 h-4" />
                        編集
                      </button>
                      <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded transition">
                        <Trash2 className="w-4 h-4" />
                        削除
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="grid md:grid-cols-3 gap-4 mt-8 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  登録日時
                </p>
                <p className="font-medium text-slate-900">
                  {new Date(selectedPlan.createdAt).toLocaleString("ja-JP")}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  最終更新
                </p>
                <p className="font-medium text-slate-900">
                  {new Date(selectedPlan.updatedAt).toLocaleString("ja-JP")}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  紐づく係数数
                </p>
                <p className="text-2xl font-bold text-emerald-600">
                  {selectedPlan.linkedFactors.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="plans" className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">供給プラン一覧</h2>
          <p className="text-slate-600">
            電力会社の供給プランと紐づいた排出係数を管理します。
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            検索（プラン名/供給会社/登録番号）
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="検索..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* List */}
        <div className="space-y-3">
          {paginatedData.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan)}
              className="w-full text-left bg-white border border-slate-200 rounded-lg p-4 hover:border-emerald-300 hover:shadow-md transition group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-700 transition">
                    {plan.planName}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {plan.companyName}
                    <span className="text-slate-400 mx-2">•</span>
                    <span className="font-mono text-slate-500">
                      登録番号: {plan.registrationId}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    紐づく係数: {plan.linkedFactors.length}件
                  </p>
                </div>
                <ChevronRight className="w-6 h-6 text-slate-400 group-hover:text-emerald-600 transition flex-shrink-0 mt-1" />
              </div>
            </button>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-slate-600">
              {filteredData.length}件中 {(currentPage - 1) * 20 + 1}-
              {Math.min(currentPage * 20, filteredData.length)}件を表示
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                前へ
              </button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded text-sm font-medium transition ${
                      currentPage === page
                        ? "bg-emerald-600 text-white"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                次へ
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
