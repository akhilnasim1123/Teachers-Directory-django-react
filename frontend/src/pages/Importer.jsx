import React, { useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const Importer = () => {
    const { user } = useAuth();
    const [csvFile, setCsvFile] = useState(null);
    const [zipFile, setZipFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState(null);
    const [errors, setErrors] = useState([]);

    const [previewData, setPreviewData] = useState([]);
    const [isPreview, setIsPreview] = useState(false);

    if (!user) {
        return <div className="p-8 text-center text-red-600 font-bold">Access Denied. Please Login.</div>;
    }

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!csvFile || !zipFile) {
            alert("Please select both files.");
            return;
        }

        const formData = new FormData();
        formData.append('csv_file', csvFile);
        formData.append('zip_file', zipFile);

        setUploading(true);
        setMessage(null);
        setErrors([]);

        try {
            const response = await api.post('import/', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setPreviewData(response.data.preview);
            setIsPreview(true);

            const hasErrors = response.data.preview.some(row => !row.is_valid);
            if (hasErrors) {
                setMessage("Review the data. Fix invalid rows directly in the table before confirming.");
            } else {
                setMessage("Review the preview. Click 'Confirm Import' to save.");
            }

        } catch (error) {
            console.error(error);
            setMessage("Upload failed.");
            setErrors([error.response?.data?.error || "Unknown error."]);
        } finally {
            setUploading(false);
        }
    };

    const handleCellChange = (index, field, value) => {
        const newData = [...previewData];
        newData[index][field] = value;

        if (!newData[index].status.includes("Edited")) {
            newData[index].status = "Edited (Pending Check)";
            newData[index].is_valid = true;
        }

        setPreviewData(newData);
    };

    const handleConfirmImport = async () => {
        setUploading(true);
        try {
            const response = await api.post('import/', { teachers_data: previewData }, {
                headers: { 'Content-Type': 'application/json' }
            });

            setMessage(response.data.message);
            setErrors(response.data.errors || []);
            setIsPreview(false);
            setPreviewData([]);
            setCsvFile(null);
            setZipFile(null);
        } catch (error) {
            console.error(error);
            setMessage("Import failed.");
            setErrors([error.response?.data?.error || "Unknown error."]);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Bulk Import Teachers</h1>

            {!isPreview ? (
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
                    <div className="mb-8">
                        <p className="text-gray-600 mb-4">
                            Upload a CSV file and Zip file. You will be able to preview and edit the data before saving.
                        </p>
                    </div>

                    <form onSubmit={handleUpload} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">CSV File</label>
                            <input type="file" accept=".csv" onChange={e => setCsvFile(e.target.files[0])} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Images ZIP File</label>
                            <input type="file" accept=".zip" onChange={e => setZipFile(e.target.files[0])} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" />
                        </div>

                        <div className="pt-4">
                            <button type="submit" disabled={uploading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50">
                                {uploading ? 'Processing...' : 'Start Import'}
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Preview & Edit</h2>
                        <div className="space-x-4">
                            <button onClick={() => setIsPreview(false)} className="text-gray-500 hover:text-gray-700 underline">Cancel</button>
                            <button
                                onClick={handleConfirmImport}
                                disabled={uploading}
                                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-50"
                            >
                                {uploading ? 'Importing...' : 'Confirm Import'}
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto border rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">Image</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">First Name</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Name</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subjects</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {previewData.map((row, idx) => (
                                    <tr key={idx} className={row.is_valid ? 'bg-white' : 'bg-red-50'}>
                                        <td className="px-4 py-2 whitespace-nowrap">
                                            {row.image_url ? (
                                                <img src={row.image_url} alt="Profile" className="h-10 w-10 rounded-full object-cover" />
                                            ) : (
                                                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
                                                    <svg className="h-6 w-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                                                    </svg>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-2 whitespace-nowrap text-xs">
                                            {row.is_valid ? (
                                                <span className="text-green-600 font-medium">
                                                    {row.status || 'Valid'}
                                                </span>
                                            ) : (
                                                <span className="text-red-600 font-medium" title={row.status}>
                                                    {row.status?.substring(0, 20)}...
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-2 whitespace-nowrap">
                                            <input type="text" value={row.first_name || ''} onChange={(e) => handleCellChange(idx, 'first_name', e.target.value)} className="w-full text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary p-1" />
                                        </td>
                                        <td className="px-4 py-2 whitespace-nowrap">
                                            <input type="text" value={row.last_name || ''} onChange={(e) => handleCellChange(idx, 'last_name', e.target.value)} className="w-full text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary p-1" />
                                        </td>
                                        <td className="px-4 py-2 whitespace-nowrap">
                                            <input type="email" value={row.email || ''} onChange={(e) => handleCellChange(idx, 'email', e.target.value)} className="w-full text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary p-1" />
                                        </td>
                                        <td className="px-4 py-2 whitespace-nowrap">
                                            <input type="text" value={row.phone_number || ''} onChange={(e) => handleCellChange(idx, 'phone_number', e.target.value)} className="w-full text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary p-1" />
                                        </td>
                                        <td className="px-4 py-2 whitespace-nowrap">
                                            <input
                                                type="text"
                                                value={Array.isArray(row.subjects) ? row.subjects.join(', ') : row.subjects}
                                                onChange={(e) => handleCellChange(idx, 'subjects', e.target.value.split(',').map(s => s.trim()))}
                                                className="w-full text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary p-1"
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {message && (
                        <div className={`mt-4 p-3 rounded-md text-sm ${message.includes("failed") ? 'bg-red-50 text-red-800' : 'bg-blue-50 text-blue-800'}`}>
                            {message}
                        </div>
                    )}
                </div>
            )}

            {message && !isPreview && (
                <div className={`mt-8 p-4 rounded-md ${errors.length > 0 ? 'bg-yellow-50 text-yellow-800' : 'bg-green-50 text-green-800'}`}>
                    <p className="font-bold">{message}</p>
                    {errors.length > 0 && (
                        <ul className="list-disc list-inside mt-2 text-sm">
                            {errors.map((err, i) => <li key={i}>{err}</li>)}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
};

export default Importer;
