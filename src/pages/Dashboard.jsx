
import React, { useState } from 'react';
import { useHomework } from '../contexts/HomeworkContext';
import { useAuth } from '../contexts/AuthContext';
import HomeworkCard from '../components/HomeworkCard';
import Navbar from '../components/Navbar';
import { Filter, Calendar, CheckSquare, List, XCircle } from 'lucide-react';

export default function Dashboard() {
    const { homeworks, loading } = useHomework();
    const { currentUser } = useAuth();
    const [filter, setFilter] = useState('all'); // all, upcoming, my_posts, completed

    const filteredHomeworks = homeworks.filter(homework => {
        const isCompleted = homework.completedBy?.includes(currentUser?.uid);
        const isMyPost = homework.postedByUID === currentUser?.uid;
        const now = new Date();

        if (filter === 'completed') return isCompleted;
        if (filter === 'missed') return !isCompleted && homework.dueDate < now;

        // For other tabs, we might want to hide completed ones or show them?
        // Let's hide completed in 'upcoming' and 'all' to keep it clean, or show with strikethrough (handled in card)
        if (filter === 'upcoming') return !isCompleted && homework.dueDate >= now;
        if (filter === 'my_posts') return isMyPost;

        return true; // 'all'
    }).sort((a, b) => {
        // Secondary sort: Due date
        if (filter === 'upcoming') {
            return a.dueDate - b.dueDate; // Nearest first
        }
        if (filter === 'missed') {
            return b.dueDate - a.dueDate; // Most recently missed first
        }
        return b.timestamp - a.timestamp; // Newest posted first
    });

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <Navbar />

            <div className="max-w-5xl mx-auto px-4 py-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Homework Dashboard</h1>
                    <p className="text-gray-600">Stay updated with your class assignments.</p>
                </header>

                {/* Tabs / Filter */}
                <div className="flex overflow-x-auto pb-4 gap-2 mb-6 scrollbar-hide">
                    <button
                        onClick={() => setFilter('all')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === 'all' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
                    >
                        <List className="w-4 h-4" /> All Homework
                    </button>
                    <button
                        onClick={() => setFilter('upcoming')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === 'upcoming' ? 'bg-accent text-white shadow-md' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
                    >
                        <Calendar className="w-4 h-4" /> Upcoming Due
                    </button>
                    <button
                        onClick={() => setFilter('missed')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === 'missed' ? 'bg-red-500 text-white shadow-md' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
                    >
                        <XCircle className="w-4 h-4" /> Missed
                    </button>
                    <button
                        onClick={() => setFilter('my_posts')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === 'my_posts' ? 'bg-secondary text-white shadow-md' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
                    >
                        <Filter className="w-4 h-4" /> My Posts
                    </button>
                    <button
                        onClick={() => setFilter('completed')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === 'completed' ? 'bg-green-600 text-white shadow-md' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}
                    >
                        <CheckSquare className="w-4 h-4" /> Completed
                    </button>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredHomeworks.length > 0 ? (
                            filteredHomeworks.map(homework => (
                                <HomeworkCard key={homework.id} homework={homework} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                                <p className="text-gray-500">No homework found for this filter.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
