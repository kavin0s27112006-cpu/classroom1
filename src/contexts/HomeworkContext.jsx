
import React, { createContext, useContext, useState, useEffect } from "react";
import { db } from "../firebase";
import {
    collection,
    addDoc,
    query,
    onSnapshot,
    orderBy,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp
} from "firebase/firestore";
import { useAuth } from "./AuthContext";

const HomeworkContext = createContext();

export function useHomework() {
    return useContext(HomeworkContext);
}

export function HomeworkProvider({ children }) {
    const [homeworks, setHomeworks] = useState([]);
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();

    useEffect(() => {
        // Real-time listener for homeworks
        // Ordering by due date is a common requirement, but initially we might just get all
        const q = query(collection(db, "homeworks"), orderBy("timestamp", "desc"));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const docs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                // Convert timestamps to JS Date objects for easier handling
                dueDate: doc.data().dueDate?.toDate ? doc.data().dueDate.toDate() : new Date(doc.data().dueDate),
                timestamp: doc.data().timestamp?.toDate ? doc.data().timestamp.toDate() : new Date()
            }));
            setHomeworks(docs);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching homeworks:", error);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    function addHomework(title, description, subject, dueDate) {
        return addDoc(collection(db, "homeworks"), {
            title,
            description,
            subject,
            dueDate: new Date(dueDate), // Ensure it's stored as Date/Timestamp
            postedByUID: currentUser.uid,
            postedByName: currentUser.displayName || "Anonymous",
            timestamp: serverTimestamp(),
            completedBy: [] // Array of user UIDs who marked it completed
        });
    }

    function markAsCompleted(homeworkId) {
        if (!currentUser) return;
        // Logic: Append user ID to 'completedBy' array
        // We'd ideally use arrayUnion but for simplicity in this context:
        const homework = homeworks.find(h => h.id === homeworkId);
        if (!homework) return;

        if (homework.completedBy && homework.completedBy.includes(currentUser.uid)) {
            // Already completed
            return;
        }

        const newCompletedBy = [...(homework.completedBy || []), currentUser.uid];
        const homeworkRef = doc(db, "homeworks", homeworkId);
        return updateDoc(homeworkRef, {
            completedBy: newCompletedBy
        });
    }

    function deleteHomework(homeworkId) {
        // Optional Admin feature
        return deleteDoc(doc(db, "homeworks", homeworkId));
    }

    const value = {
        homeworks,
        addHomework,
        markAsCompleted,
        deleteHomework,
        loading
    };

    return (
        <HomeworkContext.Provider value={value}>
            {children}
        </HomeworkContext.Provider>
    );
}
