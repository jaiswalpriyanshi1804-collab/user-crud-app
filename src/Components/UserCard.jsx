const UserCard=({val,handledelete,idx,handleUpdate})=>{


return(
<div className="border-gray-200 bg-white p-5 rouneded-xl shadow-md flex flex-col items-center gap-3 h-full">

    <h2 className="text-xl font-bold text-gray-800">{val.name}</h2>
    <p className="text-gray-600">{val.email}</p>
    <img src={val.url} alt="img" className="w-24 h-24 rounded-full object-cover"/>
    <div className="flex gap-3 mt-3">
        <button  onClick={()=>{handleUpdate(idx)}} className="bg-violet-500 text-white px-4 py-2 rounded-lg">Edit</button>
        <button  onClick={()=>handledelete(idx)} className="bg-red-600 text-white px-4 py-2 rounded-lg">Delete</button>
    </div>
</div>
)

}

export default UserCard;








