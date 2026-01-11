"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { parseCSVFile, parseExcelFile } from "@/lib/utils/csv-parse";
import type { ParsedRow } from "@/lib/utils/csv-parse";
import { DEFAULT_CAMPAIGN } from "@/lib/mock-data";
import { useRouter } from "next/navigation";

interface KeywordRow {
  keyword: string;
  title: string;
}

interface SEOKeywordsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SEOKeywordsModal({ open, onClose }: SEOKeywordsModalProps) {
  const [activeTab, setActiveTab] = useState<"manual" | "import">("manual");
  const [rows, setRows] = useState<KeywordRow[]>([{ keyword: "", title: "" }]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [importedRows, setImportedRows] = useState<ParsedRow[]>([]);
  const router = useRouter();

  // Advanced options
  const [language, setLanguage] = useState("en");
  const [region, setRegion] = useState("US");
  const [contentLength, setContentLength] = useState<"short" | "medium" | "long">("medium");
  const [includeFaq, setIncludeFaq] = useState(true);
  const [linkIntensity, setLinkIntensity] = useState<"low" | "medium" | "high">("medium");

  if (!open) return null;

  const handleAddRow = () => {
    if (rows.length >= 50) {
      alert("Maximum 50 keywords per batch");
      return;
    }
    setRows([...rows, { keyword: "", title: "" }]);
  };

  const handleRemoveRow = (index: number) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  const handleRowChange = (index: number, field: keyof KeywordRow, value: string) => {
    const newRows = [...rows];
    newRows[index] = { ...newRows[index], [field]: value };
    setRows(newRows);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      let parsed: ParsedRow[];
      if (file.name.endsWith(".csv")) {
        parsed = await parseCSVFile(file);
      } else if (file.name.endsWith(".xlsx") || file.name.endsWith(".xls")) {
        parsed = await parseExcelFile(file);
      } else {
        alert("Please upload a CSV or Excel file");
        return;
      }

      setImportedRows(parsed);
    } catch (error: any) {
      alert(`Error parsing file: ${error.message}`);
    }
  };

  const handleRemoveImportedRow = (index: number) => {
    setImportedRows(importedRows.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    let validRows: KeywordRow[];

    if (activeTab === "manual") {
      validRows = rows.filter((r) => r.keyword.trim());
    } else {
      validRows = importedRows
        .filter((r) => !r.errors && r.keyword.trim())
        .map((r) => ({ keyword: r.keyword, title: r.title || "" }));
    }

    if (validRows.length === 0) {
      alert("Please enter at least one valid keyword");
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: DEFAULT_CAMPAIGN.id,
          items: validRows.map((r) => ({
            keyword: r.keyword.trim(),
            title: r.title.trim() || undefined,
          })),
          options: {
            language,
            region,
            contentLength,
            includeFaq,
            linkIntensity,
          },
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create batch");
      }

      const result = await response.json();
      onClose();
      router.push(`/dashboard/batches/articles?batchId=${result.batchId}`);
    } catch (error: any) {
      alert(`Error: ${error.message}`);
      setIsGenerating(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Add SEO Keywords</h2>
        </div>

        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab("manual")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "manual"
                  ? "border-b-2 border-purple-600 text-purple-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Manual
            </button>
            <button
              onClick={() => setActiveTab("import")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "import"
                  ? "border-b-2 border-purple-600 text-purple-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Import
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {activeTab === "manual" ? (
            <>
              <div className="space-y-3">
                {rows.map((row, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Enter SEO keyword"
                        value={row.keyword}
                        onChange={(e) => handleRowChange(index, "keyword", e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Enter title (optional)"
                        value={row.title}
                        onChange={(e) => handleRowChange(index, "title", e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                      />
                    </div>
                    <button
                      onClick={() => handleRemoveRow(index)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
              {rows.length < 50 && (
                <button
                  onClick={handleAddRow}
                  className="text-sm text-purple-600 hover:text-purple-700"
                >
                  + Add new
                </button>
              )}
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
                <input
                  type="file"
                  id="file-upload"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer inline-block rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
                >
                  Upload Excel or CSV
                </label>
                <p className="mt-3 text-sm text-gray-600">
                  Upload a file with columns: <strong>keyword</strong> and optionally{" "}
                  <strong>title</strong>
                </p>
              </div>

              {importedRows.length > 0 && (
                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-900">
                    Preview ({importedRows.filter((r) => !r.errors).length} valid rows)
                  </div>
                  <div className="max-h-60 overflow-y-auto border border-gray-200 rounded-lg">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-3 py-2 text-left">Keyword</th>
                          <th className="px-3 py-2 text-left">Title</th>
                          <th className="px-3 py-2 text-left">Status</th>
                          <th className="px-3 py-2"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {importedRows.map((row, index) => (
                          <tr
                            key={index}
                            className={row.errors ? "bg-red-50" : ""}
                          >
                            <td className="px-3 py-2">{row.keyword}</td>
                            <td className="px-3 py-2">{row.title || "—"}</td>
                            <td className="px-3 py-2">
                              {row.errors ? (
                                <span className="text-xs text-red-600">
                                  {row.errors.join(", ")}
                                </span>
                              ) : (
                                <span className="text-xs text-green-600">Valid</span>
                              )}
                            </td>
                            <td className="px-3 py-2">
                              <button
                                onClick={() => handleRemoveImportedRow(index)}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-sm text-purple-600 hover:text-purple-700"
          >
            {showAdvanced ? "Hide" : "Show"} advanced options
          </button>

          {showAdvanced && (
            <Card className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Region
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="US">United States</option>
                  <option value="GB">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content Length
                </label>
                <select
                  value={contentLength}
                  onChange={(e) => setContentLength(e.target.value as any)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="short">Short (800-1200 words)</option>
                  <option value="medium">Medium (1500-2500 words)</option>
                  <option value="long">Long (2500+ words)</option>
                </select>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="include-faq"
                  checked={includeFaq}
                  onChange={(e) => setIncludeFaq(e.target.checked)}
                  className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <label htmlFor="include-faq" className="text-sm font-medium text-gray-700">
                  Include FAQ section
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Internal Linking Intensity
                </label>
                <select
                  value={linkIntensity}
                  onChange={(e) => setLinkIntensity(e.target.value as any)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="low">Low (1-2 links)</option>
                  <option value="medium">Medium (3-5 links)</option>
                  <option value="high">High (5+ links)</option>
                </select>
              </div>
            </Card>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose} disabled={isGenerating}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isGenerating}>
            {isGenerating ? "Generating..." : "Add Keywords"}
          </Button>
        </div>
      </div>
    </div>
  );
}
