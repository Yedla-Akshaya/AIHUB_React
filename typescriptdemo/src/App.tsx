import React from 'react'

function App() {
  let studentName: string = "data";
  let cgpa: number = 9.7;
  let marks_application:boolean=true;

  let marks_insem:number=[90, 95, 85];
  function addMarks(a: number, b: number): number {
    return a + b;
  }

  let student1:{name:string,cgpa:number,consession_exist:boolean}={
    name:"datta",
    cgpa: 9.7,
    consession_exist: true,
  }
  let student2:{name:string,cgpa:number,consession_exist:boolean}={
    name:"datta",
    cgpa: 9.7,
    consession_exist: true,
  }
{/*multipleoject*/}
type student{
  name:string;
  cgpa:number;
  consession_exist:boolean;
};
letstud1:student={
  name:"datta",
  cgpa: 9.7,
  consession_exist: true,
}
letstud2:student={
  name:"datta",
  cgpa: 9.7,
  consession_exist: true,
}

  return (
    <div>App</div>
  )
}

export default App