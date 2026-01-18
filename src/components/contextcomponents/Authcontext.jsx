import { createContext, useEffect, useState } from "react";
export const Authcontext = createContext();

export default function Authcontextprovider( {children} ) {
  const [usertoken, setusertoken] = useState();
  useEffect(()=>{
    if (localStorage.getItem('token')!=null) {
 setusertoken(localStorage.getItem('token'))
  }
  },[])
  return (
    <Authcontext.Provider value={{usertoken, setusertoken}}>
      {children}
        </Authcontext.Provider>
  )
}
