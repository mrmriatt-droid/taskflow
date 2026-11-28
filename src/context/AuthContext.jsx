import { createContext, useState, useEffect } from "react";
import { onAuthStateChanged, updateProfile } from "firebase/auth";
import { auth } from "../firebase";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  //دالة تحديث الاسم
  async function updateUserName(newName) {
    if (!auth.currentUser) return;

    await updateProfile(auth.currentUser, {
      displayName: newName,
    });

    setUser({ ...auth.currentUser });
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, updateUserName }}>
      {children}
    </AuthContext.Provider>
  );
}
export default AuthProvider;
