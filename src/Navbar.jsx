import { useState } from "react"

function Navbar(){
const [search , setSearch] = useState('')

const [term, setterm] = useState(0)

// function handleClick(){
//   alert('Btn Click')
// }

// function inputHandling(e){
// console.log('Input Click' ,e.target.value)
// }
  

function fromHandling(e){
  alert(`Searching ${search}`)
}
return(

<>

<nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">About</a>
        </li>
    <li class="nav-item">
          <a class="nav-link " aria-current="page" href="#">Products</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Services</a>
        </li>    <li class="nav-item">
          <a class="nav-link " aria-current="page" href="#">Contact</a>
        </li>
   
      
      </ul>
      <form class="d-flex" onSubmit={fromHandling}>
        <input class="form-control me-2" type="search" 
        value={search} onChange={(e)=>{
          setSearch(e.target.value)
        }}
        placeholder="Search" aria-label="Search" /> 
        <button class="btn btn-outline-success"  type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
</>


)
}

export default Navbar


// SPA Application
// Single Page Application 

// Hooks 
// useState 
// useEffect
// useMemo 
// useContext 
