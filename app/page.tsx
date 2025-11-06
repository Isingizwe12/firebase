'use client';
import { onAuthStateChanged } from 'firebase/auth';
import {auth} from './lib/firebase';
import { useEffect } from 'react';
import { useState } from 'react';

export default function Home() {
  const [user,setUser] =useState<any>(null);

  useEffect(()=>{
    const lookForLoggedInUser=onAuthStateChanged(auth,(currentUser)=>{
      if(currentUser){
        console.log('User is logged in:', currentUser.email);
        setUser(currentUser);
      }
      else{
        console.log('No user is logged in');
        setUser(null);
      }
    })
  },[]);

  return (
   <>
    {/* <h1 className='text-3xl font-bold underline'>Welcome to Firebase Auth with Next.js!</h1> */}
    {!user && <h2 className='text-red-600'>No user is logged in.</h2>}
    {user && <h2 className='text-green-600'>User is logged in with {user.email}</h2>}
 
   </>
  );
}
