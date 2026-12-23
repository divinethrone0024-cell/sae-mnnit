import {Canvas} from "@react-three/fiber";
import {OrbitControls, Environment} from "@react-three/drei";
import FormulaCar from "./FormulaCar";


export default function CarScene(){

return (

<Canvas
camera={{
position:[0,3,8],
fov:45
}}
>


<ambientLight intensity={1}/>


<directionalLight
position={[5,5,5]}
intensity={2}
/>


<FormulaCar/>


<Environment preset="city"/>


<OrbitControls/>

</Canvas>

)

}