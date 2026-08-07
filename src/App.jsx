import { useState,useEffect } from "react";
function App(){
  const[posts,setPosts]=useState([]);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState(null);
  async function getPosts(){
    try{
      const response= await fetch("https://jsonplaceholder.typicode.com/posts");
      const data= await response.json()
        setPosts(data);
    }
    catch(error) {
      setError("failed to load post");
    }finally{
      setLoading(false);
    }
  }
  useEffect(() =>{
    getPosts();
  },[]);
  if(loading){
    return <h1>loading...</h1>;
  }
  if(error){
    return <h1>{error}</h1>;
  }
  return(
    <div>
      <h1>POST APP</h1>
      {posts.map((post)=>(
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
    
        </div>
      ))}
    </div>
  );
}
export default App;