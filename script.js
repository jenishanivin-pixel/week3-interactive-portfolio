function toggleAbout(){
    let aboutText=document.getElementById("aboutText");
    if(aboutText.style.display==="none"){
        aboutText.style.display="block";
    }
    else{
        aboutText.style.display="none";
    }
}
const themeBtn=document.getElementById("themeBtn");
themeBtn.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode");
});
let images=["image1.jpg","image2.jpg","image3.jpg"];
let current=0;
function nextImage(){
    current++;
    if(current>=images.length){
        current=0;
    }
    document.getElementById("slider").src=images[current];
}
function previousImage(){
    current--;
    if(current<0){
        current=images.length-1;
    }
    document.getElementById("slider").src=images[current];
}
function addTask(){
    let input=document.getElementById("taskInput");
    if(input.value===""){
        return;
    }
    let li=document.createElement("li");
    li.textContent=input.value;
    li.onclick=function(){
        li.remove();
    };
    document.getElementById("taskList").appendChild(li);
    input.value="";
}
document.getElementById("contactForm").addEventListener("submit",function(event){
    event.preventDefault();
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let message=document.getElementById("message").value;
    let error=document.getElementById("errorMessage");
    if(name===""||email===""||message===""){
        error.style.color="red";
        error.textContent="Please fill all fields";
    }else{
        error.style.color="green";
        error.textContent="Form submitted successfully";
    }
});