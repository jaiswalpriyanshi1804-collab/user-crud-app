import Form from "./Components/Form"
import UserCard from "./Components/UserCard"
import { useState } from "react";
const App=()=>{

const [userData, setUserData] = useState([]);
const [updateData, setUpdateData] = useState(null);

const handledelete=(idx)=>{
  const copyData=(userData.filter((val,i)=>i!==idx))
  setUserData(copyData);
}



const handleUpdate=(idx)=>{
setUpdateData({...userData[idx],idx:idx});

}

return(
  
    <div className="min-h-screen bg-[#F5F4F0] px-6 py-12">

        <div className="max-w-6xl mx-auto">

            <div className="mb-10">
                <p className="text-sm text-gray-500 mb-2">
                    Your WorkSpace
                </p>

                <h1 className="text-4xl font-bold tracking-tight text-[#202124]">
                    People Directory
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage your people and their information
                </p>
            </div>
  

  <Form userData={userData} setUserData={setUserData} updateData={updateData} setUpdateData={setUpdateData} />
  
  

   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8 rounded-xl"> 
    {userData.map((val,idx)=>(
        <UserCard key={idx} val={val} idx={idx}
        handledelete={handledelete} handleUpdate={handleUpdate} />
      ))}

    </div>
    </div>
    </div>
)


}
export default App;