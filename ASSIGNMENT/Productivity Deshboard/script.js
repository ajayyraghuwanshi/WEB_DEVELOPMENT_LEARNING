const toDoBtn = document.querySelector(".to-do-btn");
const dailyPlannerBtn = document.querySelector(".daily-planner-btn");
const dailyGoalBtn = document.querySelector(".daily-goal-btn");
const pomodoroTimmerBtn = document.querySelector(".pomodoro-timmer-btn");

const toDoDeshboard = document.querySelector(".to-do-deshboard");
const dailyPlannerDeshboard = document.querySelector(
  ".daily-planner-deshboard ",
);
const dailyGoalDeshboard = document.querySelector(".daily-goal-deshbaord");
const promodoroDeshboard = document.querySelector(".pomodoro-deshboard");
const main = document.querySelector(" main");
const todoBack = document.querySelector(".todo-back");
const plannerBack = document.querySelector(".planner-back");
const goalBack = document.querySelector(".goal-back");
const pomoBack = document.querySelector(".pomo-back");
    const compTodo=document.querySelector(".comp-todo")
const taskInHeading=document.querySelector(".task-in-heading")



// /============================================================

let userArray = {
    dailyGoal: "SET-YOUR GOAL",
    pomoTime: [0,0,0],
    todoList: [{ taskDone:false, taskvalue:"Add task" }],
    planner: new Array(24).fill("")
};

if (!localStorage.getItem("userDeshboard")) {
    localStorage.setItem(
        "userDeshboard",
        JSON.stringify(userArray)
    );
}

const userData = JSON.parse(
    localStorage.getItem("userDeshboard")
);

 






toDoBtn.addEventListener("click", () => {
  toDoDeshboard.style.display = "flex";
  main.style.display = "none";
});

dailyPlannerBtn.addEventListener("click", () => {
  dailyPlannerDeshboard.style.display = "flex";
  main.style.display = "none";
});

dailyGoalBtn.addEventListener("click", () => {
  dailyGoalDeshboard.style.display = "flex";
  main.style.display = "none";
});

pomodoroTimmerBtn.addEventListener("click", () => {
  promodoroDeshboard.style.display = "flex";
  main.style.display = "none";
});

todoBack.addEventListener("click", () => {
  main.style.display = "grid";
  toDoDeshboard.style.display = "none";
});

plannerBack.addEventListener("click", () => {
  main.style.display = "grid";
  dailyPlannerDeshboard.style.display = "none";
});
goalBack.addEventListener("click", () => {
  main.style.display = "grid";
  dailyGoalDeshboard.style.display = "none";
});
pomoBack.addEventListener("click", () => {
  main.style.display = "grid";
  promodoroDeshboard.style.display = "none";
});

const hours = document.querySelector("#hours");
const minutes = document.querySelector("#minutes");
const meridien = document.querySelector("#meridiem");

const dateStr = document.querySelector("#dateStr");

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function timeAndDate() {
  const date = new Date();
  const options = {
    hour: "2-digit",
    hour12: true,
  };
  const timehours = new Date().toLocaleTimeString("en-IN", options);
  const h = timehours.slice(0, 2);

  hours.textContent = `${h}`;
  minutes.textContent = `${date.getMinutes()}`;

  const amPm = date.getHours() >= 12 ? "PM" : "AM";
  meridien.textContent = `${amPm}`;

  dateStr.textContent = `${WEEKDAYS[date.getUTCDay()]} ${date.getDate()} ${MONTHS[date.getUTCMonth()]}`;
}

timeAndDate();

setInterval(timeAndDate, 1000);




 const dailyGoalInput=document.querySelector(".daily-goal-input")
 const setGoalBtn=document.querySelector(".set-goal-btn")
 const dailyGoalDisplay=document.querySelector(".goal-diaplay")


   dailyGoalDisplay.textContent=`${userData.dailyGoal}`
 setGoalBtn.addEventListener("click",()=>{
    userData.dailyGoal=dailyGoalInput.value
    localStorage.setItem("userDeshboard",JSON.stringify(userData));
 
    alert("Today's Goal Change ")
    
         dailyGoalDisplay.textContent="";
    dailyGoalDisplay.textContent=`${dailyGoalInput.value}`

    
    
    dailyGoalInput.value=""


 })


 var totalPomodoroSec=userData.pomoTime[0];
 var totalPomodoroMin=userData.pomoTime[1];
 var totalPomodoroHours=userData.pomoTime[2];

 const pomoHours=document.querySelector(".pomo-hours")
 const pomoMin=document.querySelector(".pomo-min")
 const pomoSec=document.querySelector(".pomo-sec")
        pomoMin.textContent=`${totalPomodoroMin}`
        pomoHours.textContent=`${totalPomodoroHours}`
    pomoSec.textContent=`${totalPomodoroSec}`




 function pomo(){

    totalPomodoroSec++;




    if (totalPomodoroSec==60) {
        totalPomodoroSec=0;
        totalPomodoroMin++;
        pomoMin.textContent=`${totalPomodoroMin}`
    }
    if (totalPomodoroMin==60) {
        totalPomodoroSec=0;
        totalPomodoroMin=0;
        totalPomodoroHours++;
        pomoHours.textContent=`${totalPomodoroHours}`
    }

    pomoSec.textContent=`${totalPomodoroSec}`


 userData.pomoTime[0]=totalPomodoroHours;
 userData.pomoTime[1]=totalPomodoroMin;
 userData.pomoTime[2]=totalPomodoroSec;


    localStorage.setItem("userDeshboard",JSON.stringify(userData));

 }



 const start=document.querySelector(".start")
 const pause=document.querySelector(".pause")
 const reset=document.querySelector(".reset")

var timmer;
 start.addEventListener("click",()=>{
    pomo();
    timmer=setInterval(pomo,1000);
    start.style.display="none"
 })
 pause.addEventListener("click",()=>{
clearInterval(timmer);
    start.style.display="contents"

 })
 reset.addEventListener("click",()=>{
  if (confirm("reset your focus time")) {
         totalPomodoroSec=0;
  totalPomodoroMin=0;
  totalPomodoroHours=0;
        pomoMin.textContent=`${totalPomodoroMin}`
        pomoHours.textContent=`${totalPomodoroHours}`
    pomoSec.textContent=`${totalPomodoroSec}`
clearInterval(timmer);
    start.style.display="contents"
  }

 })





 const addTaskBtn=document.querySelector(".add-task-btn")
const disTask=document.querySelector(".dis-task");
const x=document.querySelector(".x")
const taskInput=document.querySelector(".task-input")
const taskBtnToAdd=document.querySelector(".task-btn-to-add")

const todoContainer=document.querySelector(".todo-container")

function ui(){
  
  todoContainer.innerHTML=" ";
  userData.todoList.map((ele,index)=>{
    todoContainer.innerHTML+=`

     <div class="task-bar   ${(ele.taskDone)?"done":""}">

              <h1><input  ${(ele.taskDone)?"checked":""}   onclick="checkedTask('${ele.taskvalue}')" class="checkbox  " type="checkbox">${ele.taskvalue}</h1>

              <div class="task-button">
                <button onclick="edit('${ele.taskvalue}','${index}')"class="task-edit-btn"><i class="ri-edit-box-line"></i></button>
                <button onclick="del('${ele.taskvalue}','${index}')"class="task-del-btn"><i class="ri-delete-bin-6-line"></i></button>
              </div>
            </div>

`
  })
}
ui();


addTaskBtn.addEventListener("click",()=>{
    disTask.style.display="flex"

   
 

})

  x.addEventListener("click",()=>{
    disTask.style.display="none"

    })
 
var indexoflist=null;

 taskBtnToAdd.addEventListener("click",()=>{

    if(taskInput.value)
    {
      let newtask={
        taskDone:false,
        taskvalue:taskInput.value,

      }
         
if (indexoflist !== null) {
    userData.todoList[indexoflist] = newtask;
    indexoflist = null;
} else {
    userData.todoList.push(newtask);
} 

             localStorage.setItem("userDeshboard",JSON.stringify(userData));
 compTodo.innerHTML=`${totalcomplete()}/${userData.todoList.length}`

ui();

    disTask.style.display="none"
    taskInput.value=""
    taskInHeading.textContent = "ADD TASK";


    }
    else{
      alert("enter task ")
    }
 


    })

    
    
    
    // const compTodo=document.querySelector(".comp-todo")
 compTodo.innerHTML=`${totalcomplete()}/${userData.todoList.length}`

function checkedTask(val){
  userData.todoList.map((ele)=>{
    if(ele.taskvalue==val&&ele.taskDone==false)
    {
       ele.taskDone=true

    }else if(ele.taskvalue==val&&ele.taskDone==true){
       ele.taskDone=false

    }

 });

 localStorage.setItem("userDeshboard",JSON.stringify(userData));


 compTodo.innerHTML=`${totalcomplete()}/${userData.todoList.length}`

 ui()
  
}


function totalcomplete(){
   let count=0;
  userData.todoList.map((ele)=>{
    if(ele.taskDone==true){
      count++;
    }
  })
  return count;
}



function del(ele, index) {
    userData.todoList.splice(index, 1);

    localStorage.setItem("userDeshboard", JSON.stringify(userData));

    compTodo.innerHTML = `${totalcomplete()}/${userData.todoList.length}`;

    ui();
}



function edit(ele,index){
  indexoflist=index;
    taskInHeading.textContent = "EDIT TASK";

    disTask.style.display="flex"
    
  



ui();



}










const plannerInputs = document.querySelectorAll(
    ".daily-container .task"
);

const plannerDisplay = document.querySelectorAll(
    "#plannerList .task"
);
function loadPlanner() {

    plannerInputs.forEach((input, index) => {

        input.value = userData.planner[index];

        plannerDisplay[index].textContent = userData.planner[index];

    });

}

loadPlanner();
plannerInputs.forEach((input, index) => {

    input.addEventListener("input", () => {

        userData.planner[index] = input.value;

        localStorage.setItem(
            "userDeshboard",
            JSON.stringify(userData)
        );

        plannerDisplay[index].textContent = input.value;

    });

});



const quote=document.querySelector(".quote")
const attribut=document.querySelector(".attribution")


 

async function   generating(){
    let response=await fetch("https://dummyjson.com/quotes")
   
    let data=await response.json();

   

    var i=0;
    setInterval(()=>{
       if (i!=data.quotes.length) {
        quote.textContent= `"${data.quotes[i].quote}"`;
        attribut.textContent=`--${data.quotes[i].author}`;
        i++;
       }else{
        i=0;
       }

     

    },10000)
   
    
}

generating()


function weatherCondition(code) {
    const weatherCodes = {
        0: "Clear sky ☀️",
        1: "Mainly clear 🌤️",
        2: "Partly cloudy ⛅",
        3: "Overcast ☁️",
        45: "Fog 🌫️",
        48: "Depositing rime fog 🌫️",
        51: "Light drizzle 🌦️",
        53: "Moderate drizzle 🌦️",
        55: "Dense drizzle 🌧️",
        61: "Slight rain 🌧️",
        63: "Moderate rain 🌧️",
        65: "Heavy rain ⛈️",
        71: "Light snow ❄️",
        73: "Moderate snow ❄️",
        75: "Heavy snow 🌨️",
        80: "Rain showers 🌦️",
        81: "Moderate showers 🌧️",
        82: "Violent showers ⛈️",
        95: "Thunderstorm ⚡"
    };

    return weatherCodes[code] || "Unknown";
}



 
   
    









 
 

 

 

 
