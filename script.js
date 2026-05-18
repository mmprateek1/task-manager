const addBtn=document.getElementById("addBtn");
const taskInput =document.getElementById("taskInput");
const taskList=document.getElementById("taskList")

addBtn.addEventListener(
    "click",
    function(){
        let task =taskInput.value;
        let li=document.createElement("li")
        li.innerText=task;

        taskList.appendChild(li);
        
        
    }
)