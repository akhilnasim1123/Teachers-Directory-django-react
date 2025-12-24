import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

const TeacherProfile = () => {
    const { id } = useParams();
    const [teacher, setTeacher] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTeacher = async () => {
            try {
                const response = await api.get(`teachers/${id}/`);
                setTeacher(response.data);
            } catch (error) {
                console.error("Failed to fetch teacher", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTeacher();
    }, [id]);

    if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
    if (!teacher) return <div className="text-center py-20">Teacher not found.</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/" className="text-sm text-gray-500 hover:text-gray-900 mb-6 inline-block">&larr; Back to Directory</Link>
            <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
                <div className="h-48 bg-gradient-to-r from-primary to-secondary"></div>
                <div className="relative px-8 pb-8">
                    <div className="relative -mt-24 mb-6">
                        <div className="w-48 h-48 rounded-full border-8 border-white shadow-2xl overflow-hidden bg-gray-200">
                            {teacher.profile_picture ? (
                                <img src={teacher.profile_picture} alt={`${teacher.first_name} ${teacher.last_name}`} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400 text-5xl font-bold bg-gray-50">
                                    <svg className="h-24 w-24 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-black text-gray-900">{teacher.first_name} {teacher.last_name}</h1>
                            <p className="text-lg text-gray-500 mt-1">{teacher.email}</p>
                        </div>
                        <Link to={`/teacher/${id}/edit`} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors">
                            Edit Profile
                        </Link>
                    </div>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Contact & Location</h3>
                            <dl className="space-y-4">
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Phone Number</dt>
                                    <dd className="mt-1 text-base text-gray-900">{teacher.phone_number}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Room Number</dt>
                                    <dd className="mt-1 text-base text-gray-900">{teacher.room_number}</dd>
                                </div>
                            </dl>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Subjects Taught</h3>
                            <div className="flex flex-wrap gap-2">
                                {teacher.subjects.map(sub => (
                                    <span key={sub.id} className="px-3 py-1 text-sm font-medium bg-white text-primary rounded-full shadow-sm border border-gray-100">
                                        {sub.name}
                                    </span>
                                ))}
                                {teacher.subjects.length === 0 && <span className="text-gray-400 italic">No subjects assigned.</span>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherProfile;
