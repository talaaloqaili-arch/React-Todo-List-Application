import { useState } from 'react';
import Child from './Child.jsx';

function Parent(){
    const [count, setCount] = useState(0);
    const handelIncrease =() =>{
        setCount((prevCount)=> prevCount + 1);
    };
    const handelDecrease=()=>{
        setCount((prevCount)=>prevCount-1);
    };
    return(
        <div style={{textAlign:'center',marginTop:'50px'}}>
            <h1>Parent Component{count}</h1>
            <h2>Counter: {count}</h2>
        <Child 
        onIncrease={handelIncrease}
        onDecrease={handelDecrease}
        />
        </div>    
    );


}
export default Parent;

