import React, { useEffect, useState } from 'react';
import api from '../api';
import TeacherCard from '../components/TeacherCard';
import FilterStrip from '../components/FilterStrip';
import Modal from '../components/Modal';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Directory = () => {
    const { user } = useAuth();
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [letterFilter, setLetterFilter] = useState('');
    const [search, setSearch] = useState('');
    const [searchDebounce, setSearchDebounce] = useState('');

    const [deleteId, setDeleteId] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchDebounce(search);
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        fetchTeachers();
    }, [letterFilter, searchDebounce]);

    const fetchTeachers = async () => {
        setLoading(true);
        try {
            const params = {};
            if (letterFilter) params.letter = letterFilter;
            if (searchDebounce) params.search = searchDebounce;

            const response = await api.get('teachers/', { params });
            setTeachers(response.data);
        } catch (error) {
            console.error("Failed to fetch teachers", error);
        } finally {
            setLoading(false);
        }
    };

    const confirmDelete = (e, id) => {
        e.preventDefault();
        setDeleteId(id);
        setIsDeleteModalOpen(true);
    };

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await api.delete(`teachers/${deleteId}/`);
            setTeachers(teachers.filter(t => t.id !== deleteId));
            setIsDeleteModalOpen(false);
        } catch (error) {
            console.error("Failed to delete", error);
            alert("Failed to delete teacher.");
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Teacher Directory</h1>
                    <p className="mt-1 text-sm text-gray-500">Browse and find teachers in the school.</p>
                </div>
                <div className="flex gap-4">
                    {user && (
                        <Link to="/teacher/new" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary/90">
                            Add Teacher
                        </Link>
                    )}
                    <input
                        type="text"
                        placeholder="Search by name or subject..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="block w-full md:w-96 pl-4 pr-12 sm:text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary shadow-sm"
                    />
                </div>
            </div>

            <FilterStrip currentFilter={letterFilter} onFilterChange={setLetterFilter} />

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
                    {teachers.map(teacher => (
                        <div key={teacher.id} className="relative group">
                            <TeacherCard teacher={teacher} />
                            {user && (
                                <div className="absolute top-2 right-2 z-10 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Link
                                        to={`/teacher/${teacher.id}/edit`}
                                        className="p-1.5 bg-white text-blue-600 rounded-full shadow-sm hover:bg-blue-50 border border-gray-200"
                                        title="Edit"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        ✏️
                                    </Link>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); confirmDelete(e, teacher.id); }}
                                        className="p-1.5 bg-white text-red-600 rounded-full shadow-sm hover:bg-red-50 border border-gray-200"
                                        title="Delete"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                    {teachers.length === 0 && (
                        <div className="col-span-full text-center py-20 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                            <p className="text-gray-500 text-lg">No teachers found matching your criteria.</p>
                        </div>
                    )}
                </div>
            )}

            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Delete Teacher"
                message="Are you sure you want to delete this teacher? This action cannot be undone."
                confirmText="Delete"
                confirmColor="bg-red-600 hover:bg-red-500"
            />
        </div>
    );
};

export default Directory;
