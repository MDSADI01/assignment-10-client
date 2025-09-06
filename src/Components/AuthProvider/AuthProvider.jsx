import React, { useEffect, useState } from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../Firebase/firebase.init';


const AuthProvider = ({children}) => {

    const [user,setUser] = useState(null);
    const [loading, setLoading] = useState(true);



    const signUp = (email,password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password)
    }


    const logIn = (email,password)=>{
        setLoading(true);
        return signInWithEmailAndPassword(auth,email,password)
    }
    

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        });
    
        // Cleanup on unmount
        return () => unsubscribe();
      }, []);

    const logOut = () => {
        setLoading(true);
        return signOut(auth);
      };
      
      
      const setUserProfile = (name, photoURL) => {
        return updateProfile(auth.currentUser, {
          displayName: name,
          photoURL: photoURL,
        });
      };

  const authInfo = {
    signUp,
    logIn,
    logOut,
    loading,
    user,
    setUserProfile,
    
     
  }

    return (
       <AuthContext value={authInfo}>
        {children}
       </AuthContext>
    );
};

export default AuthProvider;