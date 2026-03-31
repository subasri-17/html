  function addUser() {
    let name = document.getElementById("name").value
     let password=document.getElementById("password").value

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve();
        },2000);
          }) 
    .then(()=>{
   if (name === "") {
        alert("please enter a name")
        return;
    }
    let li = document.createElement("li")
    li.textContent = name;
    document.getElementById("list").appendChild(li);
    document.getElementById("name").value = "";

})
}  
function removeUser() {
    let li = document.getElementById("list");
    if (list.lastChild) {
        list.removeChild(list.lastChild);

    }
    else {
        alert("No staff to remove")
    }


}
