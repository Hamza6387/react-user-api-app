import{ useState, useEffect } from "react";
import './App.css';
function UserData(){
    const[user,setUser]=useState([]);
    const[error,setError]=useState(null);
    const[loading,setLoading]=useState(true);
    useEffect(()=>{
        const fetchUsers= async()=>{
          try{
           setLoading(true);
           const response= await fetch("https://jsonplaceholder.typicode.com/users");
            if(!response.ok){
              throw new Error('Something went wrong');
            }
            const data=await response.json();
            setUser(data);
          }
          catch(error)
          { 
           
         setError(error.message);
          }
          finally{
            setLoading(false) ;
          }
          
        }
       fetchUsers();
        },[])
        
        if(loading)return <h2>Loading</h2>
        if(error) return <h2>Error :{error}</h2>
    return(<div className="container">
     <h3>Users</h3>
     {user.map(user=>(<p key={user.id}> {user.name} </p>))}
    </div>
    );
}
export default UserData;