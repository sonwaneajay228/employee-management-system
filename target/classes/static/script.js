const API = "http://localhost:8080/api/employees";

function getEmployees(){

fetch(API)
.then(res=>res.json())
.then(data=>{

let table="";

data.forEach(emp =>{

table += `
<tr>
<td>${emp.id}</td>
<td>${emp.name}</td>
<td>${emp.department}</td>
<td>${emp.salary}</td>
<td>
<button onclick="deleteEmployee(${emp.id})">Delete</button>
</td>
</tr>
`;

});

document.getElementById("employeeTable").innerHTML = table;

});

}

function addEmployee(){

let employee = {

name:document.getElementById("name").value,
department:document.getElementById("department").value,
salary:document.getElementById("salary").value

};

fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(employee)
}).then(()=>{
getEmployees();
});

}

function deleteEmployee(id){

fetch(API+"/"+id,{
method:"DELETE"
}).then(()=>{
getEmployees();
});

}

getEmployees();