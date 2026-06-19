import Header from "./components/Header";
import Footer from "./components/Footer";
import Course from "./components/Course";
import Attendance from "./components/Attendance";
import Note from "./components/Note";
import Profile from "./components/Profile";


function App() {  
  const userName="Akshaya"
  return (
    <div><h1>Welcome to {userName}'s  Dashboard</h1>
     <main>
      <Header />
      <Profile />
      <Course />
      <Attendance />
     </main>
      
      <Footer />
    </div>
  );
}

export default App
