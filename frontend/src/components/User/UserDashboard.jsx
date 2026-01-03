import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AppContext';

const UserDashboard = () => {
    const [subjects, setSubjects] = useState([]);
    const { url } = useAuth();

    const fetchSubjects = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${url}/Subject`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSubjects(response.data);
        } catch (error) {
            console.error('Error fetching subjects:', error);
        }
    }, [url]);

    useEffect(() => {
        fetchSubjects();
    }, [fetchSubjects]);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Available Subjects</h1>
            
            <div className="grid gap-4">
                {subjects.map(subject => (
                    <div key={subject.id} className="border p-4 rounded shadow">
                        <h3 className="text-lg font-semibold">{subject.name}</h3>
                        <p className="text-gray-600">Code: {subject.code}</p>
                        <p className="text-gray-700 mt-2">{subject.description}</p>
                        <div className="mt-3 text-sm text-gray-500">
                            <p>Created by: {subject.createdByName}</p>
                            <p>Created on: {new Date(subject.createdAt).toLocaleDateString()}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserDashboard;