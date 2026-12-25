console.log('form is rendering')
import { useState,useEffect } from "react";
import UserCard from "./UserCard";


const Form=({userData,setUserData,updateData,setUpdateData})=>{


const [formData,setDataForm]=useState({
name:"",
email:"",
url:""

});
useEffect(()=>{
  if(updateData!==null){
    setDataForm(updateData);
  }
  },[updateData]);

const handleForm=(e)=>{
setDataForm({...formData,[e.target.name]:e.target.value})

}


const handleSubmit=(e)=>{
e.preventDefault();
if(updateData!==null){
  const copyData=[...userData];
  copyData[updateData.idx]={...formData};
  setUserData(copyData);
setUpdateData(null);
}
else{
    setUserData([...userData,formData]);
}

setDataForm({
    name:"",
    email:"",
    url:""
})
};


    return(
    <div className="flex flex-col items-center p-4 mb=4">    
<form className="bg-white  border-gray-200 rounded-2xl flex flex-col items-center  p-6 md:p-8 max-w-2xl shadow-sm" onSubmit={handleSubmit}>
    <h2 className="text-xltext-gray-900 font-semibold mb-6">{updateData!==null?"Update User":"Create User"}</h2>
    
<input className="gap-2 p-2 w-full border-gray-600" type="text" value={formData.name} onChange={handleForm} name="name" placeholder="Username" />
<input className="gap-2 p-2 w-full border-gray-600" type="email" value={formData.email} onChange={handleForm} name="email" placeholder="Email"/>
<input className="gap-2 p-2 w-full border-gray-600" type="url" value={formData.url} onChange={handleForm} name="url" placeholder="url" />
<button className="gap-2 p-4 mt-4 w-full bg-violet-500 text-white rounded-xl" type="submit">{updateData!==null?"Update":"Create"}</button>

</form>
</div>


    )
};





export default Form;
