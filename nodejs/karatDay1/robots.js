// "we have a list of robot names and the parts as given below

// allParts=
// ""Rosie_sensor"",
// ""optimus_speaker"",
// ""Rosie_horn"",
// ""Ruby_antenna"",
// ""victor_display"",
// ""Rosie_speaker"",
// ""Optimus_sensor"",
// ""Ruby_sensor"",
// ""Nova_claw"",
// ""Optimus_display"",
// ""Rosie_display"",
// ""Ruby_claw"",
// ""Optimus_claw"",
// ""Victor_antenna""

// required_parts1=[ ""sensor"",""speaker"",""display"",""claw""]

// required_parts2=[""sensor"",""speaker"",""dispay""]

// required_part3=["antenna","claw"]

// return the robots that requires all the parts in required_parts.

// get_robot_for_required_part_1=[optimus]

// get_robot_for_required_part_2=[rosie,optimus]

// get_robot_for_required_part_3=[Ruby]

// "\


function robotsparts(allParts,required_parts1){
let map = new Map();
//let set = new Set()
let result =[];

let normalized = required_parts1.map(p=>p.toLowerCase());

for(let i=0; i<allParts.length; i++){
    let [r,s] = allParts[i].split("_")
    r=r.toLowerCase();
    s= s.toLowerCase();
    
    if(!map.has(r)){
        map.set(r,new Set());
    }
    map.get(r).add(s);

}


for(let [r,s] of map.entries()){
    let hasAllParts =normalized.every(req=> s.has(req.toLowerCase()));
    if(hasAllParts){
        result.push(r);
    }
}
return result
}


 const allParts=
 ["Rosie_sensor",
"optimus_speaker",
"Rosie_horn",
"Ruby_antenna",
"victor_display",
"Rosie_speaker",
"Optimus_sensor",
"Ruby_sensor",
"Nova_claw",
"Optimus_display",
"Rosie_display",
"Ruby_claw",
"Optimus_claw",
"Victor_antenna"]
//const required_parts1=[ "sensor", "speaker","display","claw"];
const required_parts2=["sensor","speaker","display"]
//const required_part3=["antenna","claw"]
console.log(robotsparts(allParts, required_parts2));