import { useState } from "react"

function SimpleSearch(){
    const [query, setQuery] = useState('')
    const data = ["Hospital A", "Office B", "Hospital C", "Office D","Hospital E", "Office F"]
    const filterData = data.filter(item => 
        item.toLowerCase().includes(query.toLowerCase())
    )
    
    return (
        <>
        <h2>Simple Search!!</h2>
        <input type="text" placeholder="search..." value={query} onChange={e=> setQuery(e.target.value)} />
        <ul>
            {filterData.length > 0 ? (
                filterData.map((item,idex)=> <li key={idex}>{item}</li>)
            ) :(<li>No Data Found</li>)

            }
        </ul>
        </>
    )
}
export default SimpleSearch