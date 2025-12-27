import { useState } from "react";
import { X, Trash2, Edit2, Plus } from "lucide-react";

interface MemoEntry {
  id: string;
  reason: string;
  createdAt: string;
  createdBy: string;
  updatedAt?: string;
}

interface LinkingMemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  factorId: string;
  factorName: string;
  planId: string;
  planName: string;
  memos: MemoEntry[];
  onSave: (memoText: string) => void;
}

export default function LinkingMemoModal({
  isOpen,
  onClose,
  factorId,
  factorName,
  planId,
  planName,
  memos,
  onSave,
}: LinkingMemoModalProps) {
  const [memoText, setMemoText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    if (!memoText.trim()) {
      alert("メモを入力してください");
      return;
    }
    onSave(memoText);
    setMemoText("");
    setIsEditing(false);
    setEditingId(null);
  };

  const handleEdit = (memo: MemoEntry) => {
    setEditingId(memo.id);
    setMemoText(memo.reason);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setMemoText("");
    setIsEditing(false);
    setEditingId(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">紐付け理由の記録</h2>
            <p className="text-sm text-slate-600 mt-1">
              係数とプランの紐付けの背景・理由を記録します
            </p>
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
          {/* Info Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">
                  排出係数
                </p>
                <p className="font-medium text-slate-900">{factorName}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">
                  供給プラン
                </p>
                <p className="font-medium text-slate-900">{planName}</p>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              {isEditing ? "メモを編集" : "紐付け理由を入力"}
              <span className="text-red-600 ml-1">*</span>
            </label>
            <textarea
              value={memoText}
              onChange={(e) => setMemoText(e.target.value)}
              placeholder="例：2024年度のMOE開示データに基づいて新規登録しました。CS部門からの依頼で、このプランには火力発電（LNG）を適用することが確認されています。"
              rows={5}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
            />
            <p className="text-xs text-slate-500 mt-2">
              記載した理由は監査ログとして記録されます。変更日時・変更者も自動的に記録されます。
            </p>

            {/* Buttons */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSave}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                {isEditing ? "更新する" : "確定する"}
              </button>
              {isEditing && (
                <button
                  onClick={handleCancel}
                  className="flex-1 border border-slate-300 text-slate-700 hover:bg-slate-50 px-6 py-2 rounded-lg font-semibold transition"
                >
                  キャンセル
                </button>
              )}
            </div>
          </div>

          {/* History */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              変更履歴
            </h3>

            {memos.length === 0 ? (
              <div className="text-center py-8">
                <Plus className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-slate-500">
                  紐付け理由はまだ記録されていません
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {memos
                  .sort(
                    (a, b) =>
                      new Date(b.createdAt).getTime() -
                      new Date(a.createdAt).getTime()
                  )
                  .map((memo, idx) => (
                    <div
                      key={memo.id}
                      className="border border-slate-200 rounded-lg p-4 hover:border-emerald-300 transition"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">
                            {idx === 0 ? "最新記録" : `更新 #${memos.length - idx}`}
                          </p>
                          <p className="text-xs text-slate-500">
                            {new Date(memo.createdAt).toLocaleString("ja-JP")}
                            {memo.createdBy && ` • ${memo.createdBy}`}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(memo)}
                            className="p-2 text-slate-600 hover:bg-slate-100 rounded transition"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded transition">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded leading-relaxed">
                        {memo.reason}
                      </p>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 p-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-white transition"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
