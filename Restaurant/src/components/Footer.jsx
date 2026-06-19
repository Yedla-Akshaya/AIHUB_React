function Footer(){
    const year = new Date().getFullYear();
    return(
        <div style={{ textAlign: 'center', backgroundColor: 'white', height:'50px', marginTop:'20px' }}>
            
            <p > &copy; {year} My Restaurant</p>
        
        </div>
    )
}
export default Footer