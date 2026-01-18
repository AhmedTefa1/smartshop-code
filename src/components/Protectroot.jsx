import React, { useContext } from 'react'
import { Authcontext } from './contextcomponents/Authcontext'
import Signin from './Signin'

export default function ProtectRoot({ children }) {
    const { usertoken } = useContext(Authcontext);

    return (<>
      {usertoken ? children : <Signin />}
      
      
      </>)
}
