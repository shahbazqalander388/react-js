import React from 'react'
import App from './App'

export default function Mydata(props,product) {
  return (
    <div>
         <p>name: {props.name}</p>
          <p>roll no:{props.rollno}</p>
           <p>age:{props.age}</p>
           <p>price {props.laptop_price}</p>

           
    </div>
  )
}
