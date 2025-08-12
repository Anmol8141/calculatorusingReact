import { useState } from 'react';
function Calculator(){
    const button = [
        '1','2','3','+',
        '4','5','6','-',
        '7','8','9','*',
        '0','.','/','=','C'
    ]
    const[val,setVal]= useState("");
    function handleClick(btn){
        if(btn === '='){
            //evaluate
            let result= eval(val)
            setVal(prev=> prev+` = ${result}`)
        } else if(btn === 'C'){
            //clear textbox
           setVal("")
        } else{
            setVal(prev=> prev+btn)
        }
    }
    return(
           
        <div>
        <input type="text"  value={val}/>
         <br /><br />
        {
            button.map(btn=>{
            return(
                <button onClick={()=>handleClick(btn)}>{btn}</button>
            )
            })
        }
        </div>
    )
}
export default Calculator;