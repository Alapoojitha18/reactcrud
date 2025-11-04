
import React from 'react'
 import {BrowserRouter,Routes,Route, Navigate} from 'react-router-dom'
import GetUSers from './pages/GetUSers';
import Error from './pages/Error';
import UpdatePage from './pages/Updatepage';
import AddUsers from './pages/AddUsers';
import SearchWeather from './pagination/SearchWeather';
import CrudAdd from './pages/CrudAdd'
import Pagination from './pages/Pagination';
import PaginationUsingApi from './pages/PaginationUsingApi';


const App=()=>{
  
  return(
    <div>
<BrowserRouter> 
<Routes>
  <Route path="/" element={<GetUSers/>}/>
  <Route path="*" element={<Navigate to="/pagenotfound"/>}/>
  <Route path="/edit/:id" element={<UpdatePage/>}/>
   <Route path="/pagenotfound" element={<Error/>}/>
  <Route path="/add" element={<AddUsers/>}></Route>
 </Routes>
 </BrowserRouter> 
<CrudAdd/>
<Pagination/>
<PaginationUsingApi/>
<SearchWeather/>
    </div>
  )
}
export default App;