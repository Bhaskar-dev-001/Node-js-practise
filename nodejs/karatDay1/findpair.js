
song_times_1 = [ 

["Stairway to Heaven", "8:05"], ["Immigrant Song", "2:27"], 

["Rock and Roll", "3:41"], ["Communication Breakdown", "2:29"], 

["Good Times Bad Times", "2:48"], ["Hot Dog", "3:19"], 

["The Crunge", "3:18"], ["Achilles Last Stand", "10:26"], 

["Black Dog", "4:55"] ]


let time = new Map();
  let target = 7*60; 
for(let [s,t] of song_times_1){
 
 const seconds = tominutes(t);
 const remaning  = target - seconds;

 if(time.has(remaning)){

    console.log(time.get(remaning) ,"+",s);

 }
time.set(seconds , s);
}

function tominutes(t){
 const [m,s] = t.split(":").map(Number);
 return m*60+s;
}

