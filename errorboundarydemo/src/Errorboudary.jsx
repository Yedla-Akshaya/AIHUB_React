import React from "react";

class Errorboundary extends React.Component {

    constructor() {
        super();
        this.state = {
         hasError: false,
         error:null,
         };
     }  
     static getDerivedStateFromError(error) {
       return { 
        hasError: true,
         error:error 
        
        }
      }
      componentDidCatch(error, info) {
        console.error("Error is:", error);
        console.error("Component Stack is", info.componentStack);
      }
        
    
    render() {
        if (this.state.hasError) {
          const FallbackComponent = this.props.Fallback;
        return(<FallbackComponent error={this.state.error} />)
        }
    return this.props.children;
      }}
      export default Errorboundary