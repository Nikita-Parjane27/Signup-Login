function signup(userName) {
    let users = ["Vaishnavi", "Vaibhav", "Nikita", "Aditya"];  

    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

console.log(signup("Nikita")); 
console.log(signup("Neha")); 
