let todo=[];
let req=prompt("Enter your request");
 
while(true){
    if(req=="quit"){
        console.log("Quitiing the App");
        break;
    }
    if(req=="list"){
        console.log("------------");
        for(let i=0;i<todo.length;i++){
             console.log(i,todo[i]);
        }
         console.log("------------");
        
    }
    else if(req=="add"){
        let task=prompt("Enter the task which you want to Add.");
        todo.push(task);
        console.log("Task Added");  
            
    }
    else if(req=="delete"){
        let i=prompt("enter the task you want to delete");
        todo.splice(i,1);
        console.log("task deleted");
    }
   
    else{
        console.log("wrong request");
    }
    req=prompt("Enter your request");
}