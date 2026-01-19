import React, { useState, useRef } from 'react';
import Papa from 'papaparse';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const FileUpload = ({ onDataLoaded, label = "Upload CSV" }) => {
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState(null);
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    const processFile = (file) => {
        setError(null);
        if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
            setError("Please upload a valid CSV file.");
            return;
        }

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                if (results.data && results.data.length > 0) {
                    onDataLoaded(results.data, file.name);
                } else {
                    setError("The CSV file appears to be empty.");
                }
            },
            error: (err) => {
                console.error("Error parsing CSV:", err);
                setError("Failed to parse CSV file.");
            }
        });
    };

    return (
        <div
            className={`glass p-10 flex flex-col items-center justify-center border-2 border-dashed transition-all duration-300 ${dragActive ? 'border-primary bg-blue-50' : 'border-glass-border'}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            style={{ minHeight: '300px' }}
        >
            <div className={`p-6 rounded-full mb-6 transition-transform duration-300 ${dragActive ? 'scale-110' : ''}`} style={{ backgroundColor: dragActive ? 'rgba(37, 99, 235, 0.2)' : 'rgba(37, 99, 235, 0.1)' }}>
                <Upload size={48} className="text-primary" />
            </div>

            <h3 className="text-xl font-bold mb-2">Upload Enrolment Data</h3>

            <p className="text-text-muted mb-8 text-center max-w-sm">
                Drag and drop your CSV file here, or click the button below to browse.
            </p>

            <input
                ref={inputRef}
                type="file"
                accept=".csv"
                onChange={handleChange}
                style={{ display: 'none' }}
            />

            <button
                className="btn btn-primary px-8 py-3"
                onClick={() => inputRef.current.click()}
            >
                <FileText size={20} />
                {label}
            </button>

            {error && (
                <div className="mt-6 flex items-center gap-2 text-danger bg-red-50 px-4 py-2 rounded-lg animate-fade">
                    <AlertCircle size={18} />
                    <span className="text-sm font-medium">{error}</span>
                </div>
            )}
        </div>
    );
};

export default FileUpload;
