import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ProgressContextType = {
    completedLessons: string[];
    userScore: number;
    markLessonComplete: (lessonId: string) => Promise<void>;
    addScore: (points: number) => Promise<void>;
    resetProgress: () => Promise<void>;
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
    const [completedLessons, setCompletedLessons] = useState<string[]>([]);
    const [userScore, setUserScore] = useState<number>(0);

    useEffect(() => {
        loadProgress();
    }, []);

    const loadProgress = async () => {
        try {
            const lessonsStr = await AsyncStorage.getItem("completedLessons");
            const scoreStr = await AsyncStorage.getItem("userScore");
            if (lessonsStr) setCompletedLessons(JSON.parse(lessonsStr));
            if (scoreStr) setUserScore(Number(scoreStr));
        } catch (e) {
            console.error("Error loading progress", e);
        }
    };

    const markLessonComplete = async (lessonId: string) => {
        try {
            if (!completedLessons.includes(lessonId)) {
                const newLessons = [...completedLessons, lessonId];
                setCompletedLessons(newLessons);
                await AsyncStorage.setItem("completedLessons", JSON.stringify(newLessons));
            }
        } catch (e) {
            console.error("Error saving lesson progress", e);
        }
    };

    const addScore = async (points: number) => {
        try {
            const newScore = userScore + points;
            setUserScore(newScore);
            await AsyncStorage.setItem("userScore", String(newScore));
        } catch (e) {
            console.error("Error saving score", e);
        }
    };

    const resetProgress = async () => {
        setCompletedLessons([]);
        setUserScore(0);
        await AsyncStorage.removeItem("completedLessons");
        await AsyncStorage.removeItem("userScore");
    };

    return (
        <ProgressContext.Provider value={{ completedLessons, userScore, markLessonComplete, addScore, resetProgress }}>
            {children}
        </ProgressContext.Provider>
    );
}

export function useProgress() {
    const context = useContext(ProgressContext);
    if (context === undefined) {
        throw new Error("useProgress doit être utilisé à l'intérieur de ProgressProvider");
    }
    return context;
}
