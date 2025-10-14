import React from "react";
function StudentComponent((name,number)){
    return(
    <>
    <h1>Welcome to React</h1>
    <StudentComponent name="Rajesh" number="1001"/>
    <StudentComponent name="Ramesh" number="1002"/>
    <StudentComponent name="Raghu" number="1003"/>
    <StudentComponent name="Raju" number="1004"/>
    </>
    )
}
export default App