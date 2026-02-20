
class slidingwindow{
  
  constructor(limit,windows){

this.limit= limit;
this.windows=windows;
this.users= new Map();
  }
  
  isAllowed(userid){
    const now = Date.now();
    
    if(!this.users.has(userid)){
      this.users.set(userid,[]);
    }
    
    
    const timestamp = this.users.get(userid);
    
    while(timestamp.length && now-timestamp[0]>this.windows){
      timestamp.shift();
    }
    
    if(timestamp.length>= this.limit){
      return false;
    }
    timestamp.push(now);
    return true;
    
  }
  static  main(){
  const s1 = new slidingwindow(3,5000);
  console.log(s1.isAllowed(1));
     console.log(s1.isAllowed(1));
       console.log(s1.isAllowed(1));
         console.log(s1.isAllowed(1));
            console.log(s1.isAllowed(1));
  }
  
}
slidingwindow.main();
