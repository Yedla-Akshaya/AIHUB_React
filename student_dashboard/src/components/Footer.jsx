function Footer(){
    const year = new Date().getFullYear();
    return(
        <div>
            <hr />
            <p> &copy; {year} My Website</p>
            <hr />
        </div>
    )
}
export default Footer