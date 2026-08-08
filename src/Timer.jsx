import { useRef, useState } from "react";

function Timer()
{
    const[sec,setSec]= useState(0)
    const[run,setRun]=useState(false)
    const countref=useRef(null)

    function start()
    {
        if(run) return;

        setRun(true);
      countref.current=  setInterval(()=>{
        setSec(prev=>prev+1)
        },500)
    }

    function stop()
    {
        setRun(false);
        clearInterval(countref.current);
    }

    function reset()
    {
        setRun(false);
        clearInterval(countref.current);
        setSec(0)
    }
    return(
        <div>
            <h1>seconds:{sec}</h1>
            <button onClick={start}>Start</button>
            <button onClick={stop}>Stop</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}
export default Timer;