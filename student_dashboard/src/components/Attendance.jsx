function Attendance(){
    const classHeld=75;
    const classesAttended=65;
    const percentage=classesAttended/classHeld*100;
   let status="";
    if(percentage>=75){
        status="Promoted";
    }
    return(
        <div>
            <hr />
            <h3>Attendance</h3>
            <p>Attendance: {percentage.toFixed(2)}%</p>
            <p>{/* {status} */}
                {percentage>=75 ? "Promoted" : "Attendance is below 75%. Please try to attend more classes."}
            </p>
            <hr />
        </div>
    )
}
export default Attendance