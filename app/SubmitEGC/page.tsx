"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ECGDashboard() {
  const [patientId, setPatientId] = useState("");
  const [recordType, setRecordType] = useState("");
  const [file, setFile] = useState(null);

  const router = useRouter();

  const handleAnalyse = () => {
    if (!patientId || !recordType || !file) {
      alert("Please complete all fields and upload a file.");
      return;
    }

    console.log("Submitting ECG:", {
      patientId,
      recordType,
      fileName: file.name,
    });

    // simulate processing delay
    setTimeout(() => {
      router.push("/reports");
    }, 1000);
  };

  const handleExport = () => {
    const reportData = {
      patientId: "ECG-2024-0041",
      status: "MODERATE RISK",
      findings: {
        rhythm: "Irregular — possible atrial fibrillation",
        rate: "78 bpm",
      },
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ecg-report.json";
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Top Nav */}
      <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">ECG Scan</h1>

        <nav className="flex gap-6 text-sm items-center">
          <Link href="/" className="text-gray-300 hover:text-white">
            Home
          </Link>

          <Link href="/DashBoard" className="text-gray-300 hover:text-white">
            Dashboard
          </Link>

          <Link href="/SubmitEGC" className="text-teal-400 font-medium">
            Submit ECG
          </Link>

          <Link href="/Reports" className="text-gray-300 hover:text-white">
            Reports
          </Link>

          <button
            onClick={() => router.push("/login")}
            className="text-gray-300 hover:text-white"
          >
            Logout
          </button>
        </nav>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        {/* LEFT PANEL */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Submit ECG Record</h2>

          {/* Upload */}
          <div
            onClick={() => document.getElementById("ecgFile").click()}
            className="border-2 border-dashed border-teal-500 bg-teal-50 rounded-lg p-8 text-center mb-6 cursor-pointer hover:bg-teal-100 transition"
          >
            <p className="text-teal-700 font-medium">
              {file ? file.name : "↑ Drop or click to upload ECG file"}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              .csv .txt .xml .pdf
            </p>
          </div>

          <input
            id="ecgFile"
            type="file"
            className="hidden"
            onChange={(e) => setFile(e.target.files[0])}
          />

          {/* Patient ID */}
          <label className="block text-sm font-medium mb-1">
            Patient ID
          </label>
          <input
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            className="w-full border rounded-md p-2 mb-4"
            placeholder="Enter patient ID"
          />

          {/* Record Type */}
          <label className="block text-sm font-medium mb-1">
            Record Type
          </label>
          <input
            value={recordType}
            onChange={(e) => setRecordType(e.target.value)}
            className="w-full border rounded-md p-2 mb-6"
            placeholder="e.g. resting / stress"
          />

          {/* Analyse Button */}
          <button
            onClick={handleAnalyse}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold"
          >
            Analyse ECG
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">
              Anomaly Report — Patient #ECG-2024-0041
            </h2>

            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-md text-sm font-semibold">
              ⚠ MODERATE RISK
            </span>
          </div>

          <div className="space-y-3">
            <Row
              label="Rhythm"
              value="Irregular — possible atrial fibrillation detected"
              warning
            />
            <Row label="Rate" value="78 bpm · Within normal range" />
            <Row
              label="PR Interval"
              value="210 ms · Mildly prolonged"
              warning
            />
            <Row label="QRS" value="95 ms · Normal" />
            <Row
              label="ST Segment"
              value="No significant elevation or depression"
            />
          </div>

          {/* Export Button */}
          <button
            onClick={handleExport}
            className="mt-6 bg-slate-900 text-white px-4 py-2 rounded-md float-right"
          >
            ↓ Export Report
          </button>
        </div>
      </div>
    </div>
  );
}

/* Row Component */
function Row({ label, value, warning }) {
  return (
    <div
      className={`flex flex-col gap-1 p-3 rounded-md border-l-4 ${
        warning
          ? "border-orange-500 bg-orange-50"
          : "border-teal-500 bg-gray-50"
      }`}
    >
      <span className="text-xs uppercase text-gray-500 font-semibold">
        {label}
      </span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}