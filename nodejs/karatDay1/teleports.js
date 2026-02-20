/*
teleporters1 = [
  "3,1",  // From tile 3 to tile 1
  "4,2",  // From tile 4 to tile 2
  "5,10"  // From tile 5 to tile 10
]

Visual example for N = 12:

       "3,1"
     ┌─<───<─┐                                    
     v       │
 0 → 1 → 2 → 3 . 4 . 5 . 6 → 7 → 8 → 9 → 10 → 11 → 12
         ^       │   │                    ^
         └─<───<─┘   └──>───>───>───>───>──┘
           "4,2"             "5,10"

Rules:
- The player rolls a die and moves forward.
- If they land on a tile with a teleporter, they are instantly transported.
- Only one teleporter is activated per roll.
- The player cannot move past the final tile N.

Write a function that returns all unique tiles the player can reach in a single die roll.

Example:  
N = 12, start = 0, die = 6, teleporters1 above → [1, 2, 10, 6].

*/
function teleports(teleporters1,start,dice,tile){
  let result = new Set();

  let teleportmap =new Map();
  
  for(let m of teleporters1){
    const [f,t] = m.split(",").map(Number);
    teleportmap.set(f,t);
  }

  for(let roll=1; roll<=dice; roll++){
    let nexttile = start+roll;
 
    if(nexttile>tile) continue;
    if(teleportmap.has(nexttile)){
      nexttile = teleportmap.get(nexttile);
    }
    result.add(nexttile);
   
  }
  return Array.from(result);
 
}

const teleporters1 = [
  "3,1",  // From tile 3 to tile 1
  "4,2",  // From tile 4 to tile 2
  "5,10"  // From tile 5 to tile 10
]

console.log(teleports(teleporters1,0,6,12));