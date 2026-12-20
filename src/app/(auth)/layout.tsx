import React from 'react';

const AuthLayout = ({children} : {children: React.ReactNode}) => {
    return (
        <>
        {/* <h2>Authentication related page</h2> */}
          {children}  
        </>
    );
};

export default AuthLayout;