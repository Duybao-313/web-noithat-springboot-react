
import type{ ReactNode } from "react";
import Navigation from "../components/Navigation";
type MainLayoutProps={
children:ReactNode
}

const ClientLayout = ({children}:MainLayoutProps) => {
  return (
    <div className="bg-white">
     
       

     
       
          <Navigation/>
        
       
      <main >{children}</main>
    </div>
  );
};

export default ClientLayout;
