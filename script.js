let form=document.getElementById("myForm");
let input=document.getElementById("input");
let deadlineInput=document.getElementById("deadline");
let priorityInput=document.querySelector(".select");
let btn=document.getElementById("btn");

let todayList=document.getElementById("todayList");
let futureList=document.getElementById("futureList");
let completedList=document.getElementById("completedList");


   function getTodayDate() {
      const today = new Date();
      return today.toISOString().split("T")[0];
    }


    btn.addEventListener("click",(e)=>{
        e.preventDefault();

        const taskText=input.value.trim();
        const deadline=deadlineInput.value;
        const priority=priorityInput.value;

        if(!taskText || !deadline || !priority){
            alert("Please fill all fields.")
            return;
        }

        const task=document.createElement("li");
        task.innerHTML=`
        <span>${taskText}(Deadline:${deadline})
             <span class="priority ${priority}">${priority.toUpperCase()}</span>
        </span>
        <div class="actions">
          <button class="toggle">Complete</button>
          <button class="delete">Delete</button>
        </div>
      `;

      task.querySelector(".delete").addEventListener("click", ()=>{
        task.remove();
      });

      task.querySelector(".toggle").addEventListener("click",()=>{
        if(task.classList.contains("completed")){
            task.classList.remove("completed");
            task.querySelector(".toggle").textContent="Complete";
            distributeTask(task, deadline);
        }else{
         task.classList.add("completed");
          task.querySelector(".toggle").textContent = "Undo";
          completedList.appendChild(task);
        }
      })

       distributeTask(task, deadline);
          input.value = "";
      deadlineInput.value = "";
      priorityInput.value = "";


    })

     function distributeTask(task, deadline) {
      const today = getTodayDate();
      if (deadline === today) {
        todayList.appendChild(task);
      } else {
        futureList.appendChild(task);
      }
    }