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

function login(userName, password) {
    let users = ["Vaibhav", "Tanuja", "Nikita", "Aditya"];  
    const correctPassword = "Admin@123";

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    }

    if (password === correctPassword) {
        return "Login Successful...";
    } else {
        return "Wrong Password....";
    }
}
console.log(login("Nikita", "Admin@123"));
console.log(login("ram", "12345"));
console.log(login("unknown", "admin@123"));
