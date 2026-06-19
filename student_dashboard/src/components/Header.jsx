function Header(){
    return(
        <div>
            <hr />
            <nav> 
                <ul style={{
                    display:"flex",
                    listStyle:"none",
                    gap:"20px",
                    padding:"10px"
                }}>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
            <hr />
        </div>
    )
}
export default Header