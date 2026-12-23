import {motion} from "framer-motion";
import {useEffect,useState} from "react";


export default function GarageIntro(){

const [loading,setLoading]=useState(true);


useEffect(()=>{

setTimeout(()=>{
setLoading(false)
},5000)

},[])



if(!loading)
return null;


return (

<motion.div

initial={{opacity:1}}
animate={{opacity:0}}
transition={{
delay:4.5,
duration:0.8
}}

className="
fixed
z-50
inset-0
bg-black
flex
items-center
justify-center
"

>


<div className="text-center">


<motion.h1

initial={{
opacity:0,
letterSpacing:"20px"
}}

animate={{
opacity:1,
letterSpacing:"5px"
}}

transition={{
duration:2
}}

className="
text-5xl
font-bold
text-red-600
"

>

SAE MNNIT

</motion.h1>



<motion.p

initial={{opacity:0}}
animate={{opacity:1}}

transition={{
delay:2
}}

className="
mt-5
text-cyan-400
tracking-[8px]
"

>

SYSTEM INITIALIZING

</motion.p>



<div className="mt-10 text-gray-400">

<p>CHASSIS ........ ✓</p>
<p>POWERTRAIN .... ✓</p>
<p>ELECTRONICS ... ✓</p>
<p>AERODYNAMICS .. ✓</p>

</div>



</div>


</motion.div>

)

}