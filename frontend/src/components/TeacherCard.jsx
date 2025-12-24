import React from 'react';
import { Link } from 'react-router-dom';

const TeacherCard = ({ teacher }) => {
    return (
        <Link to={`/teacher/${teacher.id}`} className="group relative flex flex-col items-center bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden hover:-translate-y-1">
            <div className="w-full h-32 bg-gradient-to-r from-primary/10 to-secondary/10 absolute top-0 left-0" />
            <div className="relative mt-8 mb-4">
                <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-200">
                    {teacher.profile_picture ? (
                        <img src={teacher.profile_picture} alt={`${teacher.first_name} ${teacher.last_name}`} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-3xl font-bold bg-gray-50">
                            <svg className="h-12 w-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                    )}
                </div>
            </div>

            <div className="px-4 pb-6 text-center w-full">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">{teacher.first_name} {teacher.last_name}</h3>
                <p className="text-sm text-gray-500 mt-1">{teacher.email}</p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {teacher.subjects && teacher.subjects.slice(0, 3).map(sub => (
                        <span key={sub.id} className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-md">
                            {sub.name}
                        </span>
                    ))}
                    {teacher.subjects && teacher.subjects.length > 3 && (
                        <span className="px-2 py-1 text-xs font-medium bg-gray-50 text-gray-400 rounded-md">
                            +{teacher.subjects.length - 3}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default TeacherCard;
