import { useState } from "react";
import { Upload, AlertCircle, CheckCircle, X } from "lucide-react";

interface UploadedFile {
  id: string;
  filename: string;
  uploadedAt: string;
  recordCount: number;
  status: "success" | "processing" | "error";
  message?: string;
}

export default function CSVUploadForm() {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [year, setYear] = useState<number | "">("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([
    {
      id: "UP001",
      filename: "moe_factors_2024.csv",
      uploadedAt: "2024-01-15T10:30:00Z",
      recordCount: 2408,
      status: "success",
      message: "正常にインポートされました",
    },
    {
      id: "UP002",
      filename: "moe_factors_2023.csv",
      uploadedAt: "2023-01-20T09:15:00Z",
      recordCount: 2356,
      status: "success",
      message: "正常にインポートされました",
    },
  ]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !year) {
      alert("ファイルと年度を選択してください");
      return;
    }

    setIsUploading(true);
    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const newFile: UploadedFile = {
      id: `UP${String(uploadedFiles.length + 1).padStart(3, "0")}`,
      filename: selectedFile.name,
      uploadedAt: new Date().toISOString(),
      recordCount: Math.floor(Math.random() * 1000) + 2000,
      status: "success",
      message: "正常にインポートされました",
    };

    setUploadedFiles([newFile, ...uploadedFiles]);
    setSelectedFile(null);
    setYear("");
    setIsUploading(false);
  };

  const years = [2024, 2023, 2022, 2021, 2020];

  return (
    <section id="upload" className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="container mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            データアップロード
          </h2>
          <p className="text-slate-600">
            環境省が開示するCSVファイルから排出係数データをインポートします。
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upload Area */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-slate-200 p-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                ファイルをアップロード
              </h3>

              {/* Year Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  年度 <span className="text-red-600">*</span>
                </label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value === "" ? "" : parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">選択してください</option>
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}年度
                    </option>
                  ))}
                </select>
              </div>

              {/* Drag and Drop Area */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-6 text-center transition ${
                  isDragOver
                    ? "border-emerald-500 bg-emerald-50"
                    : "border-slate-300 bg-slate-50 hover:border-slate-400"
                }`}
              >
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                <p className="text-sm font-medium text-slate-900 mb-1">
                  ファイルをドラッグ＆ドロップ
                </p>
                <p className="text-xs text-slate-500 mb-4">またはクリックして選択</p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-input"
                />
                <label htmlFor="file-input" className="cursor-pointer">
                  <button
                    type="button"
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  >
                    ファイルを選択
                  </button>
                </label>
              </div>

              {/* Selected File Info */}
              {selectedFile && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 text-sm">
                    <p className="font-medium text-blue-900">{selectedFile.name}</p>
                    <p className="text-blue-700 text-xs mt-1">
                      {(selectedFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Upload Button */}
              <button
                onClick={handleUpload}
                disabled={!selectedFile || !year || isUploading}
                className={`w-full mt-6 py-2 px-4 rounded-lg font-semibold transition ${
                  selectedFile && year && !isUploading
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed"
                }`}
              >
                {isUploading ? "アップロード中..." : "アップロード"}
              </button>
            </div>
          </div>

          {/* Upload History */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              アップロード履歴
            </h3>
            <div className="space-y-3">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start gap-4">
                    {file.status === "success" ? (
                      <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    ) : file.status === "processing" ? (
                      <div className="w-6 h-6 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                    )}

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-slate-900">
                            {file.filename}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            {new Date(file.uploadedAt).toLocaleString("ja-JP")}
                          </p>
                        </div>
                        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-slate-100 text-slate-700">
                          {file.recordCount}件
                        </span>
                      </div>

                      {file.message && (
                        <div
                          className={`text-sm mt-2 p-2 rounded ${
                            file.status === "success"
                              ? "bg-emerald-50 text-emerald-700"
                              : file.status === "error"
                                ? "bg-red-50 text-red-700"
                                : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {file.message}
                        </div>
                      )}
                    </div>

                    <button className="text-slate-400 hover:text-red-600 transition">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h4 className="font-semibold text-blue-900 mb-3">
            アップロード手順
          </h4>
          <ol className="space-y-2 text-sm text-blue-800">
            <li className="flex gap-3">
              <span className="font-semibold flex-shrink-0">1.</span>
              <span>
                環境省Webサイトから対象年度のCSVファイルをダウンロードします
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold flex-shrink-0">2.</span>
              <span>対象年度を選択してファイルをアップロードします</span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold flex-shrink-0">3.</span>
              <span>
                システムが自動的にデータを処理し、排出係数テーブルに登録します
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold flex-shrink-0">4.</span>
              <span>
                供給プランとの紐付けが必要な場合は、供給プラン画面から実施してください
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
