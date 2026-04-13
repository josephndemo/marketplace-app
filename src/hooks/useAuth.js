import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import auth from "../firebase/auth";
import { useStore } from "../store/useStore";

export default function useAuth() {
  const setUser = useStore((state) => state.setUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user || null);
    });

    return () => unsubscribe();
  }, []);
}