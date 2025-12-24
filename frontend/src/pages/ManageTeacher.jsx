import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';

const ManageTeacher = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const isEdit = !!id;

    if (!user) {
        return <div className="p-8 text-center text-red-600 font-bold">Access Denied. Please Login.</div>;
    }

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [roomNumber, setRoomNumber] = useState('');
    const [availableSubjects, setAvailableSubjects] = useState([]);
    const [selectedSubjects, setSelectedSubjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    useEffect(() => {
        fetchSubjects();
        if (isEdit) fetchTeacher();
    }, [id]);

    const fetchSubjects = async () => {
        try {
            const res = await api.get('subjects/');
            setAvailableSubjects(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchTeacher = async () => {
        try {
            const res = await api.get(`teachers/${id}/`);
            const t = res.data;
            setFirstName(t.first_name);
            setLastName(t.last_name);
            setEmail(t.email);
            setPhoneNumber(t.phone_number);
            setRoomNumber(t.room_number);
            setSelectedSubjects(t.subjects.map(s => s.id));
        } catch (err) {
            console.error(err);
            setError("Failed to load teacher data.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (selectedSubjects.length > 5) {
            setError("Cannot select more than 5 subjects.");
            return;
        }

        if (isEdit) {
            setIsConfirmModalOpen(true);
        } else {
            confirmSave();
        }
    };

    const confirmSave = async () => {
        setLoading(true);
        setIsConfirmModalOpen(false);

        const data = {
            first_name: firstName,
            last_name: lastName,
            email,
            phone_number: phoneNumber,
            room_number: roomNumber,
            subject_ids: selectedSubjects
        };

        try {
            if (isEdit) {
                await api.put(`teachers/${id}/`, data);
            } else {
                await api.post('teachers/', data);
            }
            navigate('/');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.email ? "Email already exists." : "Failed to save teacher.");
            setLoading(false);
        }
    };

    const handleSubjectChange = (subjectId) => {
        setSelectedSubjects(prev => {
            if (prev.includes(subjectId)) {
                return prev.filter(id => id !== subjectId);
            } else {
                if (prev.length >= 5) return prev;
                return [...prev, subjectId];
            }
        });
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8">{isEdit ? 'Edit Teacher' : 'Add New Teacher'}</h1>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    </div>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8 bg-white p-10 rounded-2xl shadow-lg border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-base font-semibold text-gray-800">First Name</label>
                        <input type="text" required value={firstName} onChange={e => setFirstName(e.target.value)} className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary text-base py-3 px-4 transition-shadow duration-200 focus:shadow-md" />
                    </div>
                    <div>
                        <label className="block text-base font-semibold text-gray-800">Last Name</label>
                        <input type="text" required value={lastName} onChange={e => setLastName(e.target.value)} className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary text-base py-3 px-4 transition-shadow duration-200 focus:shadow-md" />
                    </div>
                </div>

                <div>
                    <label className="block text-base font-semibold text-gray-800">Email Address</label>
                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary text-base py-3 px-4 transition-shadow duration-200 focus:shadow-md" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-base font-semibold text-gray-800">Phone Number</label>
                        <input type="text" required value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary text-base py-3 px-4 transition-shadow duration-200 focus:shadow-md" />
                    </div>
                    <div>
                        <label className="block text-base font-semibold text-gray-800">Room Number</label>
                        <input type="text" required value={roomNumber} onChange={e => setRoomNumber(e.target.value)} className="mt-2 block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary text-base py-3 px-4 transition-shadow duration-200 focus:shadow-md" />
                    </div>
                </div>

                <div>
                    <label className="block text-base font-semibold text-gray-800 mb-4">Subjects (Max 5)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {availableSubjects.map(sub => (
                            <label key={sub.id} className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${selectedSubjects.includes(sub.id) ? 'bg-primary/5 border-primary ring-1 ring-primary' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'}`}>
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                                    checked={selectedSubjects.includes(sub.id)}
                                    onChange={() => handleSubjectChange(sub.id)}
                                    disabled={!selectedSubjects.includes(sub.id) && selectedSubjects.length >= 5}
                                />
                                <span className="ml-2 text-sm text-gray-900">{sub.name}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="pt-6">
                    <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-6 border border-transparent rounded-lg shadow-md text-lg font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 transition-all transform hover:scale-[1.01]">
                        {loading ? 'Saving...' : (isEdit ? 'Update Teacher' : 'Save Teacher')}
                    </button>
                    <p className="mt-4 text-xs text-center text-gray-400">Profile picture upload handled via Importer or Separate View</p>
                </div>
            </form>

            <Modal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={confirmSave}
                title="Confirm Update"
                message="Are you sure you want to update this data?"
                confirmText="Update"
                confirmColor="bg-primary hover:bg-primary/90"
            />
        </div>
    );
};

export default ManageTeacher;
