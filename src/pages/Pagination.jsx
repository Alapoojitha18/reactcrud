import React,{useState} from 'react'
import data from './data'
function Pagination(){
    // console.log(data)
    let recordsPerPage=10;
    let[currentpages,setCurrentpages]=useState(1);
    let totalPages=Math.ceil(data.length/recordsPerPage);
    function getRecords(){
        let firstIndex=(currentpages-1)*totalPages;
        let lastIndex=firstIndex+totalPages;
        return data.slice(firstIndex,lastIndex);
    }
    let prevPage=()=>{
        if(currentpages>1){
            setCurrentpages(prev=>prev-1);
        }
    }
    let nextPage=()=>{
        if(currentpages<totalPages){
            setCurrentpages(next=>next+1);
        }
    }

    return(
        <>
        {
            getRecords().map(res=>(<p key={res.id}>{res.name}</p>))
        }
        <button disabled={currentpages===1}  onClick={prevPage}>PrevPage</button>
        {currentpages} of {totalPages}
        <button disabled ={currentpages===totalPages}onClick={nextPage}>NextPage</button>
        </>
    )
}
export default Pagination;