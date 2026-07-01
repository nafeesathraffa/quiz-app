let qs = [
  {
    q: "1.What is the capital of india?",
    ops: [
      "Kerala", "Jammu Kashmir", "Mumbai", "New Delhi"
    ],
    ans: "New Delhi"
  },
  {
    q: "Who is known as the Father of the Nation in India?",
    ops: [
      "Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "B. R. Ambedkar"
    ],
    ans: "Mahatma Gandhi"
  },
  {
    q: "How many states are there in India?",
    ops: [
      "25", "27", "23", "29"
    ],
    ans: "29"
  },
  {
    q: "Which is the largest animal in the world?",
    ops: [
      "Elephant", "Blue Whale", "Giraffe", "Shark"
    ],
    ans: "Blue Whale"
  },
  {
    q: "Which festival is known as the festival of lights?",
    ops: [
      "Holi", "Eid", "Diwali", "Christmas"
    ],
    ans: "Diwali"
  },
  {
    q: "What is the national animal of India?",
    ops: [
      "Lion", "Tiger", "Elephant", "Peacock"
    ],
    ans: "Tiger"
  },
  {
    q: "Which is the longest river in India?",
    ops: [
      "Ganga", "Yamuna", "Godavari", "Narmada"
    ],
    ans: "Ganga"
  },
  {
    q: "How many hours are there in one day?",
    ops: [
      "22", "25", "60", "24"
    ],
    ans: "24"
  },
  {
    q: "Which organ pumps blood to the human body?",
    ops: [
      "Liver", "Kidney", "Lungs", "Heart"
    ],
    ans: "Heart"
  },
  {
    q: "Which planet is called the red palnet?",
    ops: [
      "Venus", "Mars", "Jupiter", "Saturn"
    ],
    ans: "Jupiter"
  },
];

let a = [];

const name = document.querySelector('#name');
const submitBtn = document.querySelector('.submit-btn');
const alertmsg = document.querySelector('.alert');
const question = document.querySelector('.question');
const options = document.querySelectorAll('.options');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const finBtn = document.querySelector('.fin-btn');
const qno = document.querySelector('.no');
const almsg = document.querySelector('.al');
const msg = document.querySelector('.msg');
const cont1 = document.querySelector('.container1');
const cont2 = document.querySelector('.container2');
const cont3 = document.querySelector('.container3');
const timer = document.querySelector('.timer');

let nameValue = name.value;
let sec = 0
let min =  3
let count = 0;

submitBtn.addEventListener("click", function(){
  nameValue = name.value;
  if (!nameValue.trim()){
    danger()  
  }
  else if(nameValue.trim()){
    success(nameValue)
    cont1.style.display = 'none';
    cont2.style.display = 'flex';
    cont3.style.display = 'none';
  }  
let clearing = setInterval(function(){

  if(sec!=0){
    sec = sec - 1
  }
  else if(sec == 0 && min != 0){
    sec = 59
    min = min - 1
  }
  
  if(sec<10){
    timer.innerHTML = `0${min}:0${sec}`
  }
  else{
    timer.innerHTML = `0${min}:${sec}`
  }
  if(sec == 0 && min == 0){
    clearInterval(clearing)
    cont2.style.display = 'none'
    cont3.style.display = 'block'
    calc(a)
  }
}, 1000)
})
let currentIndex = 0
question.innerHTML =  qs[currentIndex].q  
options.forEach(function(option, index){
  option.innerHTML = qs[currentIndex].ops[index]
})

if(currentIndex!=qs.length-1){
  nextBtn.addEventListener('click', function(){   
    if(!a[currentIndex]){
        console.log("null");
        almsg.style.display = 'block'
        almsg.textContent ="you havent entered anything"
        almsg.classList.add('danger')
        setTimeout(function(){
          almsg.style.display = 'none'
        }, 2000)
        return;
      }
    
    prevBtn.style.display = 'inline'  
    currentIndex =currentIndex + 1
    question.innerHTML =  qs[currentIndex].q  
    options.forEach(function(option, index){
      option.innerHTML = qs[currentIndex].ops[index]
    })
    qno.textContent = `question no:${currentIndex + 1}`
    options.forEach(function(option, index){
      option.classList.remove('select') 
      if(a[currentIndex] == qs[currentIndex].ops[index]){
        option.classList.add('select') 
      }
      
      
    })
    if(currentIndex==qs.length-1){
      nextBtn.style.display = 'none'
      finBtn.style.display = "inline"
      }
  })
}


prevBtn.addEventListener('click', function(){  
    currentIndex =currentIndex - 1
    question.innerHTML =  qs[currentIndex].q  
    options.forEach(function(option, index){
      option.innerHTML = qs[currentIndex].ops[index]
      option.classList.remove('select')
      if(a[currentIndex] == qs[currentIndex].ops[index]){
        
        option.classList.add('select')        
      }
    })
    qno.textContent = `question no:${currentIndex + 1}`
    if(currentIndex == 0){
      prevBtn.style.display = 'none'
    }
    if(currentIndex!=qs.length-1){
      nextBtn.style.display = 'inline'
      finBtn.style.display = "none"
    }
})

finBtn.addEventListener('click', function(){
  calc(a)
  
})



options.forEach(function(option){  
  option.addEventListener('click',function(){
    options.forEach(function(op){
      op.classList.remove('select')
    })
    if(option){
    option.classList.add('select')
    a[currentIndex] = option.textContent       
    }    
  })
})

function calc(array){

  array.forEach(function(an,index){
    if(array[index] == qs[index].ans){
      count = count + 1
    }
  })
  cont1.style.display = 'none';
  cont2.style.display = 'none';
  cont3.style.display = 'block';

  msg.innerHTML = `<h2>${nameValue} has scored ${count}/10</h2>`
}

function success(name){
  alertmsg.style.display = "block"
  alertmsg.textContent = "your name have been saved"
  alertmsg.classList.remove('danger')
  alertmsg.classList.add('success')
  setTimeout(()=>{
    alertmsg.style.display = "none"
  }, 2000)
  
}

function danger(){
  alertmsg.style.display = "block"
  alertmsg.textContent = "you havent entered any name"
  alertmsg.classList.add('danger')
  alertmsg.classList.remove('success')
  console.log("you havent entered any name");
  setTimeout(()=>{
    alertmsg.style.display = "none"
  }, 2000)
}


