import React, { useContext } from 'react'
import { Authcontext } from './contextcomponents/Authcontext';
import Home from './Home';

export default function Protectauth({children}) {
    const { usertoken } = useContext(Authcontext);
  
  return (
    <>
      {!usertoken ? children : <Home />}
    </>
  )
}
