function scrollToForm(){

    document.getElementById("register")
    .scrollIntoView({
        behavior: "smooth"
    });
}

/* Form Validation */

document.getElementById("registrationForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value;
    let message = document.getElementById("message").value.trim();

    let mode = document.querySelector('input[name="mode"]:checked');

    let terms = document.getElementById("terms").checked;

    // Validation

    if(name === ""){
        alert("Please enter full name");
        return;
    }

    if(email === "" || !email.includes("@")){
        alert("Please enter valid email");
        return;
    }

    if(phone.length !== 10){
        alert("Phone number must be 10 digits");
        return;
    }

    if(course === ""){
        alert("Please select course");
        return;
    }

    if(mode === null){
        alert("Please select learning mode");
        return;
    }

    if(message === ""){
        alert("Please enter message");
        return;
    }

    if(!terms){
        alert("Please accept terms and conditions");
        return;
    }

    // Success Message

    document.getElementById("successMessage")
    .style.display = "block";

    // Reset Form

    document.getElementById("registrationForm")
    .reset();

}); // Form validation ends here


/* Dynamic To-Do List */

const addTaskBtn =
document.getElementById("addTaskBtn");

addTaskBtn.addEventListener("click",
function(){

    const taskInput =
    document.getElementById("taskInput");

    const taskValue =
    taskInput.value.trim();

    if(taskValue === ""){
        alert("Enter task");
        return;
    }

    const li =
    document.createElement("li");

    li.innerHTML = `
    
    ${taskValue}

    <button class="deleteBtn">
    Delete
    </button>
    
    `;

    document.getElementById("taskList")
    .appendChild(li);

    taskInput.value = "";

    // Delete Task

    li.querySelector(".deleteBtn")
    .addEventListener("click",
    function(){

        li.remove();

    });

});