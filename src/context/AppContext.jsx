import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);        // Firebase Auth user
    const [profile, setProfile] = useState(null); // Firestore user profile
    const [loading, setLoading] = useState(true); // 🔑 prevents navbar flicker

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (currentUser) => {
            // 🔹 Not logged in
            if (!currentUser) {
                setUser(null);
                setProfile(null);
                setLoading(false);
                return;
            }

            // 🔹 Logged in
            setUser(currentUser);

            try {
                // 🔥 Fetch user profile (role) from Firestore
                const ref = doc(db, "users", currentUser.uid);
                const snap = await getDoc(ref);

                if (snap.exists()) {
                    setProfile(snap.data());
                } else {
                    setProfile(null);
                }
            } catch (error) {
                console.error("Error fetching user profile:", error);
                setProfile(null);
            }

            setLoading(false); // ✅ auth + profile ready
        });

        return () => unsub();
    }, []);

    const logout = async () => {
        setLoading(true);          // ✅ REQUIRED FIX
        await signOut(auth);
        setUser(null);
        setProfile(null);
        setLoading(false);
    };

    return (
        <AppContext.Provider value={{ user, profile, loading, logout }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const ctx = useContext(AppContext);
    if (!ctx) {
        throw new Error("useApp must be used inside AppProvider");
    }
    return ctx;
};
