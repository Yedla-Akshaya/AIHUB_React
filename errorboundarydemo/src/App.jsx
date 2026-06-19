import React from 'react'
import Coursedetail from './components/Coursedetail'
import ProgressTracker from './components/ProgressTracker'
import LectureVedio from './components/LectureVedio'
import Errorboundary from './Errorboudary'
import LectureFallbackUI from './components/Lecturefallbackui'

function App() {
  return (
    <div className='flex flex-wrap gap-3'> 
    <h1> Course Dashboard</h1>
    <div className='flex flex-wrap gap-3'>
    <Coursedetail/>
    {/* wrapper component */}
    <Errorboundary Fallback={LectureFallbackUI}>
    <LectureVedio/>
     </Errorboundary>
    <ProgressTracker/>  
   
    </div>
    
    </div>
  )
}

export default App

// try{
//   rederig -- rendering error
// }
// catch(errorboundary-class component){
 
// }