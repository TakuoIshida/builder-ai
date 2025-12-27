import { X, AlertTriangle, Building2, FileText } from "lucide-react";

interface AffectedInvoice {
  id: string;
  invoiceNumber: string;
  companyId: string;
  companyName: string;
  count: number;
  totalAmount: number;
}

interface ImpactAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemType: "factor" | "plan";
  itemName: string;
  affectedInvoices: AffectedInvoice[];
  totalAffectedCount: number;
  onConfirmDelete: () => void;
  isDeleting?: boolean;
}

export default function ImpactAnalysisModal({
  isOpen,
  onClose,
  itemType,
  itemName,
  affectedInvoices,
  totalAffectedCount,
  onConfirmDelete,
  isDeleting = false,
}: ImpactAnalysisModalProps) {
  if (!isOpen) return null;

  const itemLabel = itemType === "factor" ? "排出係数" : "供給プラン";
  const hasAffected = affectedInvoices.length > 0;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-start justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                削除確認 - 影響範囲分析
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                このアイテムを削除する前に、影響範囲を確認してください
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Warning Box */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <p className="text-sm font-semibold text-amber-900">
              削除対象: <span className="font-bold">{itemName}</span>
            </p>
            <p className="text-sm text-amber-800 mt-2">
              この{itemLabel}を削除するとシステムから削除されます。請求書計算に影響する可能性があります。
            </p>
          </div>

          {/* Impact Summary */}
          {hasAffected ? (
            <>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">
                      影響を受ける請求書数
                    </p>
                    <p className="text-3xl font-bold text-slate-900">
                      {totalAffectedCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">
                      影響を受ける会社数
                    </p>
                    <p className="text-3xl font-bold text-slate-900">
                      {affectedInvoices.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">
                      総影響額
                    </p>
                    <p className="text-3xl font-bold text-red-600">
                      ¥
                      {affectedInvoices
                        .reduce((sum, inv) => sum + inv.totalAmount, 0)
                        .toLocaleString("ja-JP")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Affected Companies */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-slate-600" />
                  影響を受ける企業・請求書
                </h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {affectedInvoices.map((invoice) => (
                    <div
                      key={invoice.id}
                      className="border border-slate-200 rounded-lg p-4 hover:border-red-300 transition"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">
                            {invoice.companyName}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            会社ID: {invoice.companyId}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-semibold">
                          {invoice.count}件
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600 pt-2 border-t border-slate-200">
                        <FileText className="w-4 h-4" />
                        <span>影響額: ¥{invoice.totalAmount.toLocaleString("ja-JP")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Warning */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-sm font-semibold text-red-900">
                  ⚠️ 注意：この削除は取り消せません
                </p>
                <p className="text-sm text-red-800 mt-2">
                  削除前に関連部門（CS・会計）に確認してください。削除後は影響を受けた請求書の再計算が必要になる場合があります。
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-600 font-medium">
                この{itemLabel}は現在使用されていません
              </p>
              <p className="text-sm text-slate-500 mt-2">
                安全に削除できます。
              </p>
            </div>
          )}

          {/* Confirmation Checkbox */}
          {hasAffected && (
            <div className="mb-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 mt-1 rounded border-slate-300 text-red-600 focus:ring-red-500"
                />
                <span className="text-sm text-slate-700">
                  影響を理解し、この削除を実行することを承認します。
                </span>
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 p-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-white transition"
          >
            キャンセル
          </button>
          <button
            onClick={onConfirmDelete}
            disabled={isDeleting}
            className={`px-6 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
              isDeleting
                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                : "bg-red-600 text-white hover:bg-red-700"
            }`}
          >
            {isDeleting ? "削除中..." : "削除する"}
          </button>
        </div>
      </div>
    </div>
  );
}
