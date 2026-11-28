export function toRadians(deg){
    let x =  (deg * Math.PI) / 180
    return x
}
export function forwardKinematics(L1 , L2 , angle1 , angle2){
    let a1 = toRadians(angle1)
    let a2 = toRadians(angle2)
    let x1 = L1 * Math.cos(a1)
    let y1 = L1 * Math.sin(a1)
    let x2 = x1 + L2 * Math.cos(a1+a2)
    let y2 = y1 + L2 * Math.sin(a1+a2)
    return {
        joint : {x:x1 , y:y1},
        tip :{x:x2 , y:y2}
    }
}