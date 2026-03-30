import { useEffect, useState } from "react";

function ProductList(){
const[product,setProduct]=useState([]);
const[error,setError]=useState(null);
const[loading,setLoading]=useState(true);

function handleDelete(id) {
  setProduct(prev =>prev.filter(item=>item.id!==id)
  );
}
useEffect(()=>{
    console.log(product)
    const fetchProduct= async()=>{
  
        try{
             setLoading(true)
              const data= await fetch('https://fakestoreapi.com/products');
         if(!data.ok){
            throw new Error("something went wrong")
         }
         const prod= await data.json();
         setProduct(prod);
         console.log(product);
         console.log(product[0]);

        }
        catch(error){
         setError(error.message)
        }
        finally{
            setLoading(false);
        }
   
    }
    
       fetchProduct();
       
},[])

if(loading)return<h2>Loading..</h2>
if(error) return <h2>error:{error}</h2>
return (<div>
 {product.map(item=>(<p key={item.id}>{item.title}
  <button onClick={()=>handleDelete(item.id)}>Delete</button>
 </p>
))}
</div>)
}
export default ProductList;