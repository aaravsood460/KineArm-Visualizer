import React,{useState} from "react"
import ControlPanel from "./controlpanel";
import { forwardKinematics } from "./kinematics";
import Datalog from "./datalog";
import Visualizer from "./visualizer";

function Robotic(){
  const [arm , setArm] = useState({
    L1 : 100,
    L2 : 100,
    angle1 : 45,
    angle2 : 60
  })
  let [nextId,setNextId] = useState(1)
  const [log , setLog ] = useState([])
  const record = ()=>{
  let r = forwardKinematics(arm.L1 , arm.L2 , arm.angle1 ,arm.angle2 )

  let entry = {
    id : nextId,
    angle1:arm.angle1,
    angle2:arm.angle2,
    x1 : r.joint.x.toFixed(2),
    x2 : r.tip.x.toFixed(2),
    y1 : r.joint.y.toFixed(2),
    y2 : r.tip.y.toFixed(2),
  };
  setLog(prev=>[entry, ...log].slice(0,20))
   setNextId(prev=>prev+1)
}
  return(
    <div>
      <ControlPanel arm={arm}  setArm={setArm} onCommit={record} />
      <Visualizer arm={arm}/>
      <Datalog log={log} />
    </div>
  )
}
export default Robotic;