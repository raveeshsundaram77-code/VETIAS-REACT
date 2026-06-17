import { useState, useEffect } from "react"

function App (){
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [department,setDepartment]=useState("")
  const [age,setAge]=useState("")

  const[students,setStudents]=useState([])

  const [editIndex,setEditIndex]=useState(null)
  
  return(
    <div 
    style={{
      width:"700px",
      margin: "30px auto",
      padding:"25px",
      borderRadius:"15px",
      boxShadow:"0 0 15px rgba(0,0,0,0.2)"
    }}>
      <h1
      style={{
        textAlign:"center"
      }}>Learner Registration</h1>
      <input

          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e)=>
          setName(e.target.value)}

           style={inputStyle}
      />

      <input
       type="email" 
       placeholder="Enter Email" 
       value={email}
       onChange={(e)=>
       setEmail(e.target.value)
      }
       style={inputStyle}
      />
      <input 
       type="text" 
       placeholder="Enter Department" 
       value={department}
       onChange={(e)=>
       setDepartment(e.target.value)}

      />
      <input 
       type="number" 
       placeholder="Enter Age" 
       value={age}
       onChange={(e)=>
       setAge(e.target.value)}

      />  
      <button onclick={handlesubmit}
      style={buttonstyle}
      >
       {editIndex !== null ?"Update Student":"Add Student"}</button>
       <h2>Student List</h2>
       <table
border="1"
cel1Padding="10"
style={{
   width:"100%", 
   borderCollapse:"collapse"}}
>
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Department</th>
      <th>Age</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {
     students.map(
      (student,index)=>(
        <tr key={index}>
          <td>{student.name}</td>
          <td>{student.email}</td>
          <td>{student.department}</td>
          <td>{student.age}</td>
          <td>
            <button>onclick={()=> 
            handleEdit(index)} Edit</button>
            <button onclick={() =>
              handleDelete(index)
            }
            style={{
              marginLeft:"10px"
            }}>Delete</button>             
            </td>

        </tr>
        
      )
     )
    }
  </tbody>

</table>

    </div>
  )
}