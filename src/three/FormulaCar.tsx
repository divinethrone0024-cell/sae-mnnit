import {useFrame} from "@react-three/fiber";
import {useRef} from "react";
import * as THREE from "three";


export default function FormulaCar(){


const car = useRef<THREE.Group>(null);



useFrame(()=>{

if(car.current){

car.current.rotation.y +=0.01;

}

});



return (

<group ref={car}>


{/* Chassis */}

<mesh position={[0,0.5,0]}>

<boxGeometry args={[4,0.4,1.5]}/>

<meshStandardMaterial color="red"/>

</mesh>



{/* Cockpit */}

<mesh position={[0,0.9,0]}>

<boxGeometry args={[1.5,0.5,1]}/>

<meshStandardMaterial color="black"/>

</mesh>



{/* Front Wing */}

<mesh position={[2,0.3,0]}>

<boxGeometry args={[1,0.1,2]}/>

<meshStandardMaterial color="white"/>

</mesh>



</group>

)

}