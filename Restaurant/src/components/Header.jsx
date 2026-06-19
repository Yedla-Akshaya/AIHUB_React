import Note from "./note"
function Header(){
    return(
 
 <div> 
<div className="box">
    <div className="box1">
<img src="/src/assets/burger.png" alt="restaurant logo" width="400" height="100" />
<p style={{ fontWeight: 'bold',margin:'0px' }}>Veg Burger</p>
<p style={{ color: 'green', backgroundColor: 'lightgreen', display: 'inline-block',margin:'0px' }}>Veg</p>
<p style={{ margin:'0px' }}> Tasty burger</p>
<p style={{ margin:'0px' }}>120 Rs</p>
<button style={{ backgroundColor: 'orange', display: 'inline-block', color:'white', border:'none' }}>Add to Cart</button>
<Note />
</div>

</div>
</div>
 
    )
}
export default Header