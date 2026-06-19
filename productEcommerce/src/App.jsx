
// function App() {
//   const ProductList = [
//     {
//       id: 1,
//       imgsrc: "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117",
//       name: "HeadPhones",
//       price: 89999,
//       rating: 2,
//       isAvailable: true,
//     },
//     {
//       id: 2,
//       imgsrc: "/src/assets/Apple.png",
//       name: "Laptop",
//       price: 89990,
//       rating: 5,
//       isAvailable: false,
//     },
//     {
//       id: 3,
//       imgsrc: "/src/assets/Apple.png",
//       name: "Smart Watch",
//       price: 8999,
//       rating: 4,
//       isAvailable: true,
//     },
//   ];

//   return (
//     <>
//       <h1>Welcome to my store</h1>

//       <div className="container">
//         {ProductList.map((item) => (
//           <ProductCard product={item} key={item.id} />
//         ))}
//       </div>
//     </>
//   );
// }

// export default App;
// const App = () => {
//   const {name,setName}=useState("laptop")
//    const {qty,setqty}=useState(1)
//  const nameupdatedHandler=()=>{
//   setName("android mobile");
//  }
//  const qtyupdateHandler=()=>{
//   setqty(pq=>pq+1)
//  }


//   return (
//     <div>
//       <p>product name: {name}</p>
//       <button onClick={nameupdatedHandler}>update name</button>
//       <br/>
//       <p>Quantity: {qty}</p>
//       <button onClick={qtyupdateHandler}>Increase Quantity</button>
//       <br/>
  
//       </div>
//   )
// }

// export default App
// function App() {
//    const [offers,setoffers]=usestate([
//     "extra cashback on purchase over 5000","free delivery for prime members"
//    ]);
//    constaddoffers=()=>{
//     setoffers([...offers, "new offer"])
//    }
//    constremovedpfferhandler=(index)=>{
//     const updatedoffers=offers.filter((offer,i)=>i!==index);
//     setoffers(updatedoffers);
//    }
  
//    return(
//     <div >
//       <h2> todays exiting offers</h2>
//       <ul>
//         {offers.map((offer, index) => (
//           <li key={index}>{offer}</li>
//         ))}
//       </ul>
//       <button onClick={addoffers}>Add Offer</button>
//       <button onClick={() => removedpfferhandler(0)}>Remove First Offer</button>

//     </div>
//    )
// }

// import { useState } from 'react'

// const App = () => {
//   const[courselist,setcourses]=useState(["c","python"])
//   const[newcourse,setinput]=useState("")
//   const inputhandler=(event)=>{
//     setinput(event.target.value)
//   }
//   // const addcoursehandler=()=>{
//   //   setcourses([...courselist,inpcourse])
    
    
//   // }
//   const addcoursehandler=()=>{
//     if(inpcourse.trim()==="")
//       return;

//     setcourses(prevCL=>[...prevCL,inpcourse])
//     setinput("")
//   }
//   const removedcoursehandler=(index)=>{
//     const updatedcourselist=courselist.filter((course,i)=>i!==index);
//       i!==index;
//     setcourses(updatedcourselist);
//   }
  

//   return (
//     <div>
//     <input
//     type="text"
//     name="inpcourse"
//     value={inpcourse}
//    placeholder="Enter the course"
//     onChange={inputhandler}/>
//     <button onClick={addcoursehandler}>Add course</button>
//    <h3> confirm the courses</h3>
//    {
//     courselist.map((courseItem,index)=>(
//       <p key={index}>{courseItem}</p>


   
      
//     ))
//    }
//    <ul>
//     <button onClick={() => removedcoursehandler(0)}>Remove first course</button>
//    </ul>
   
//   </div>
//   )
// }

// export default App
// import React from 'react'
// import { useState,useRef } from 'react'

// const App = () => {
//   const [courseList,setCourses] = useState(["C","Python"])
//   // const [inpCourse,setInput] = useState("")
//   const inputref=useRef();


//   // const inputHandler = (event)=>{
//   //   setInput(event.target.value)
//   // }
//   const addCourseHandler = ()=>{
//     const inputV = document.getElementById('course-input')
//     const newCourse = inputV.value
//     const  newcourse=inputref.current.value


//     if(newCourse.trim()=== '')
//       return;
//     setCourses(prevCL=>[...prevCL,newCourse])
//     // setInput('')
//     inputref.current.value = ''

//   }
//   const removeCourses = () =>{
//     const updatedList = courseList.filter((ci)=>(
//       // ci[0].toLowerCase().startsWith('c')
//       ci.length <= 3


//     )

//     )
//     setCourses(updatedList)
//   }
//   return (
//     <div>
//       <h2>Enter the Courses you excel in</h2>
//       <input
//           type = "text"
//           name = "inpCourse"
//           // value = {inpCourse}
//           id =  'course-input'
//           ref={inputref}
//           placeholder="Enter the course" />
//           {/* onChange={inputHandler} /> */}
//       <button onClick={addCourseHandler}>
//         Add Course
//       </button>

//       <h3>Confirm the courses u master in..</h3>
//     <ul>
//       {
//         courseList.map((courseItem,index)=>(
//           <li key = {index}>
//             {courseItem}
//           </li>



//         )

//         )
//       }
//       </ul>
//       <button onClick={removeCourses}>
//         Display coursees starting with 'c'
//       </button>
      
//     </div>
//   )
// }

// export default App
// import React, { useState } from 'react'


// const App = () => {
//   const [cardata,setcardata]=useState({
//     name:"ram",
//     manufacturer:"toyota",
//     model:"",
//     year:2025,
//   })
//   const manufacturerchnghandler=(event)=>{
//     setcardata({...cardata,manufacturer:event.target.value})
//   }
//   const modelchanghandler=(event)=>{
//     setcardata( prevcd=>({...prevcd,model:event.target.value}))
//   }
//   const yearchanghandler=(event)=>{
//     setcardata({...cardata,year:event.target.value})
//   }
//   const confirmhandler=()=>{
//     alert(`your booking is confirmed for ${cardata.manufacturer} ${cardata.model} of year ${cardata.year}`)
//   }
//   const inputhandler=(event)=>{
//     // const name=event.target.name;
//     // const value=event.target.value;

//     const{name,value}=event.target;

//     setcardata({...cardata, [name]: value})
//   }
//   return (
//     <div>
// <h2> kindly filll the details </h2>
// <h3>manufacturer:{cardata.manufacturer}</h3>
// <input type="text"
// name="manufacturer"
// value={cardata.manufacturer}
// placeholder="enter the manufacturer"
// onChange={inputhandler}/>

// <input type="text"
// name="model"
// value={cardata.model}
// placeholder="enter the model"
// onChange={inputhandler}/>

// <input type="number"
// name="year"
// value={cardata.year}
// placeholder="enter the year"
// onChange={inputhandler}/>
// <button onClick={confirmhandler}> confirm ur booking</button>
//     </div>
//   )
// }


// export default App


// import React, { useState } from 'react'
// function App() {
// const[coursedata,setcoursedata]=useState({
//   studentname:"",
//   coursename:"",
//   enrollcount:0
// })

// const inputhandler=(event)=>{
//   const{name,value}=event.target;
//   setcoursedata(prevcd=>({...prevcd,[name]:value}))
// }
// const enrollhandler=(event)=>{
//   setcoursedata(prevcd=>({...prevcd,enrollcount:prevcd.enrollcount+1}))
// }
//   return (
//     <div>
// <h1> Additional course enrollment</h1>
// <h3> {coursedata.studentname},{coursedata.coursename},{coursedata.enrollcount}</h3>
// <input type="text"
// name="studentname"
// value={coursedata.studentname}
// placeholder="enter the student name"
// onChange={inputhandler}/>

// <input type="text"
// name="coursename"
// value={coursedata.coursename}
// placeholder="enter the course name"
// onChange={inputhandler}/>

// <input type="number"
// name="enrollcount"
// value={coursedata.enrollcount}
// placeholder="enter the enroll count"
// onChange={inputhandler}/>
// <button onClick={enrollhandler}>enroll</button>
//    <h4> total student enrolled in additional course:{coursedata.enrollcount}</h4>
//     </div>
//   )
// }

// export default App


import { useState } from 'react'
const App = () => {
const[username,setusername]= useState("")
const[password,setpassword]=useState("")
const [successmssg,setsuccessmsg]=useState("")
const [errormssg,seterrormsg]=useState("")

const validusername="akshaya"
const  validpassword="12345"
const usernamehandler=(event)=>{
  setusername(event.target.value)
}
const passwordhandler=(event)=>{
  setpassword(event.target.value)
}
const loginhandler=(event)=>{
  const usr=username.trim();
  const pswd=password.trim();
  if(username==' '&& password===''){
    seterrormsg("username and password cannot be empty")
  }//field validation
  else if(urs===''){
    seterrormsg("username cannot be empty")
  }
else if(pswd===''){
  seterrormsg("password cannot be empty")

}
//business logic
else if(urs===validusername && pswd===validpassword){
  setsuccessmsg("login successful")

}
else{
  seterrormsg("invalid username or password")
}


}

  return (
    <div>
      <h2>Login</h2>
      <form onsubmit={loginhandler}>
        <label>
          <input type="text"
          name="username"
          value={username}
          placeholder="enter the username"
          onchnage={usernamehandler}/>
        </label>
        <br/>
        <label>
          <input type="password"
          name="password"
          value={password}
          placeholder="enter the password"
          onchnage={passwordhandler}/>
        </label>
        <br/>
        <button type="submit">Login</button>
        <br/>
        
       
         </form>
         {/*conditional rendering8}*/}
        {errormssg && <p >{errormssg}</p>}
        {successmssg && <p>{successmssg}</p>}
    </div>
  )
}

export default App