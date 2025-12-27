import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, Search, Edit2, Trash2 } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  company: string;
  registrationId: string;
}

interface EmissionFactor {
  id: string;
  year: number;
  moeMenu: string;
  basicFactor: number;
  adjustedFactor: number;
  supplierCompanyId: string;
  supplierCompanyName: string;
  plans: Plan[];
  createdAt: string;
  updatedAt: string;
}

export default function EmissionFactorsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [yearFilter, setYearFilter] = useState<number | "">("");
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);

  // Mock data - replace with actual API call
  const [factors] = useState<EmissionFactor[]>([
    {
      id: "EF001",
      year: 2024,
      moeMenu: "火力発電（LNG）",
      basicFactor: 0.467,
      adjustedFactor: 0.451,
      supplierCompanyId: "SC001",
      supplierCompanyName: "東京電力",
      plans: [
        { id: "P001", name: "従量電灯B", company: "東京電力", registrationId: "0001" },
        { id: "P002", name: "低圧電力", company: "東京電力", registrationId: "0002" },
      ],
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "EF002",
      year: 2024,
      moeMenu: "再生可能エネルギー",
      basicFactor: 0.0,
      adjustedFactor: 0.0,
      supplierCompanyId: "SC002",
      supplierCompanyName: "新電力A",
      plans: [
        { id: "P003", name: "再エネプラン", company: "新電力A", registrationId: "0003" },
      ],
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T10:30:00Z",
    },
  ]);

  const years = useMemo(() => {
    const uniqueYears = [...new Set(factors.map((f) => f.year))].sort(
      (a, b) => b - a
    );
    return uniqueYears;
  }, [factors]);

  const filteredData = useMemo(() => {
    return factors.filter((factor) => {
      const matchesSearch =
        factor.moeMenu.toLowerCase().includes(searchTerm.toLowerCase()) ||
        factor.supplierCompanyName
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      const matchesYear = yearFilter === "" || factor.year === yearFilter;
      return matchesSearch && matchesYear;
    });
  }, [factors, searchTerm, yearFilter]);

  const paginatedData = useMemo(() => {
    const itemsPerPage = 20;
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / 20);

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  return (
    <section id="factors" className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">排出係数一覧</h2>
          <p className="text-slate-600">
            環境省が開示する排出係数を管理します。行をクリックすると紐づくプランを表示します。
          </p>
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              検索（係数メニュー名/供給会社）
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
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              年度
            </label>
            <select
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value === "" ? "" : parseInt(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="">すべて</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}年度
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table - Desktop view */}
        <div className="hidden md:block overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  年度
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  係数メニュー
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  供給会社
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  基礎係数
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  調整係数
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-slate-900">
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((factor) => (
                <tbody key={factor.id}>
                  <tr className="border-b border-slate-200 hover:bg-slate-50 transition cursor-pointer">
                    <td className="px-6 py-4 text-sm text-slate-900">
                      {factor.year}年度
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                      {factor.moeMenu}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {factor.supplierCompanyName}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900">
                      {factor.basicFactor.toFixed(6)}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900">
                      {factor.adjustedFactor.toFixed(6)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => toggleExpand(factor.id)}
                        className="inline-flex items-center justify-center w-8 h-8 text-slate-600 hover:bg-slate-200 rounded transition"
                      >
                        {expandedRows.has(factor.id) ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </button>
                    </td>
                  </tr>

                  {/* Expanded Plans Row */}
                  {expandedRows.has(factor.id) && (
                    <tr className="bg-emerald-50 border-b border-slate-200">
                      <td colSpan={6} className="px-6 py-4">
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-3">
                            紐づくプラン
                          </h4>
                          <div className="space-y-2">
                            {factor.plans.length > 0 ? (
                              factor.plans.map((plan) => (
                                <div
                                  key={plan.id}
                                  className="flex items-center justify-between bg-white p-3 rounded border border-emerald-200"
                                >
                                  <div>
                                    <p className="text-sm font-medium text-slate-900">
                                      {plan.name}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                      {plan.company} (登録番号: {plan.registrationId})
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <button className="p-1 text-slate-600 hover:bg-slate-100 rounded transition">
                                      <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button className="p-1 text-red-600 hover:bg-red-50 rounded transition">
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <p className="text-sm text-slate-500">
                                紐づくプランはありません
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile view - Card layout */}
        <div className="md:hidden space-y-3">
          {paginatedData.map((factor) => (
            <div key={factor.id} className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                    {factor.year}年度
                  </p>
                  <p className="text-base font-semibold text-slate-900 mt-1">
                    {factor.moeMenu}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {factor.supplierCompanyName}
                  </p>
                </div>
                <button
                  onClick={() => toggleExpand(factor.id)}
                  className="text-slate-600 hover:bg-slate-100 p-2 rounded transition flex-shrink-0"
                >
                  {expandedRows.has(factor.id) ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-600 mb-1">基礎係数</p>
                  <p className="font-mono text-sm font-medium text-slate-900">
                    {factor.basicFactor.toFixed(6)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">調整係数</p>
                  <p className="font-mono text-sm font-medium text-slate-900">
                    {factor.adjustedFactor.toFixed(6)}
                  </p>
                </div>
              </div>

              {/* Expanded Plans */}
              {expandedRows.has(factor.id) && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <h4 className="font-semibold text-slate-900 mb-3 text-sm">
                    紐づくプラン
                  </h4>
                  <div className="space-y-2">
                    {factor.plans.length > 0 ? (
                      factor.plans.map((plan) => (
                        <div
                          key={plan.id}
                          className="bg-emerald-50 p-3 rounded border border-emerald-200"
                        >
                          <p className="text-sm font-medium text-slate-900">
                            {plan.name}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            {plan.company}
                          </p>
                          <p className="text-xs text-slate-500">
                            登録番号: {plan.registrationId}
                          </p>
                          <div className="flex gap-2 mt-3">
                            <button className="flex-1 flex items-center justify-center gap-1 text-xs font-medium px-2 py-1 text-slate-600 hover:bg-slate-100 rounded transition">
                              <Edit2 className="w-3 h-3" />
                              編集
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-1 text-xs font-medium px-2 py-1 text-red-600 hover:bg-red-50 rounded transition">
                              <Trash2 className="w-3 h-3" />
                              削除
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-500">
                        紐づくプランはありません
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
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
