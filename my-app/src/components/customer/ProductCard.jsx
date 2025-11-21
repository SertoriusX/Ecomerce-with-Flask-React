import React from 'react'

export default function ProductCard({data}) {
  return (
    <div>
        {data.map((d,index)=>(
            <div key={index}>
                <h1>{d.name}</h1>
            </div>
        ))}
      
    </div>
  )
}
