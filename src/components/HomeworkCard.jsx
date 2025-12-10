
import React from 'react';
import { format } from 'date-fns';
import { CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useHomework } from '../contexts/HomeworkContext';

export default function HomeworkCard({ homework }) {
    const { currentUser } = useAuth();
    const { markAsCompleted, deleteHomework } = useHomework();

    const isCompleted = homework.completedBy?.includes(currentUser?.uid);
    const isOwner = homework.postedByUID === currentUser?.uid;

    return (
        <div className={`p-5 rounded-xl shadow-sm border transition-all hover:shadow-md ${isCompleted ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'}`}>
            <div className="flex justify-between items-start mb-2">
                <div>
                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-md bg-blue-100 text-blue-700 mb-2">
                        {homework.subject}
                    </span>
                    <h3 className={`text-lg font-bold text-gray-800 ${isCompleted ? 'line-through text-gray-500' : ''}`}>
                        {homework.title}
                    </h3>
                </div>

                {isCompleted && <CheckCircle className="text-green-500 w-6 h-6" />}
            </div>

            <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                {homework.description}
            </p>

            <div className="flex items-center text-sm text-gray-500 mb-4">
                <Clock className="w-4 h-4 mr-1" />
                <span>Due: {format(homework.dueDate, 'MMM d, yyyy @ h:mm a')}</span>
            </div>

            <div className="flex justify-between items-center border-t pt-3 mt-auto">
                <span className="text-xs text-gray-400">Posted by {homework.postedByName}</span>

                <div className="flex gap-2">
                    {!isCompleted && (
                        <button
                            onClick={() => markAsCompleted(homework.id)}
                            className="px-3 py-1.5 bg-secondary text-white text-sm rounded-lg hover:bg-indigo-700 active:scale-95 transition-transform"
                        >
                            Mark Done
                        </button>
                    )}
                    {/* Optional Delete for Owner or Admin */}
                    {/* {isOwner && (
                <button 
                    onClick={() => deleteHomework(homework.id)}
                    className="text-red-500 text-xs hover:underline"
                >
                    Delete
                </button>
            )} */}
                </div>
            </div>
        </div>
    );
}
