import React from 'react'
import { useParams } from 'react-router-dom'
import ab from './images/image.png'
import productList from './Home'


function DetailPage() {

const {id}=useParams();

const productList=[
  {
    id:1,
    productImage:"https://images.herzindagi.info/image/2024/Jan/Intricate-Abstract-Floral-Mehndi-Design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 10000"
  },

  {
    id:2,
     
    productImage:"https://cdn0.weddingwire.in/articles/images/7/2/5/1/img_81527/mehndi-designs-amrita-henna-mehndi-designs-full-hand.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 5000"
  },
  {
    id:3,
     productImage:"https://www.wedlockindia.com/wp-content/uploads/2023/03/front-hand-mehndi-design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 90"
  },
  { 
     id:4,
    productImage:"https://www.wedlockindia.com/wp-content/uploads/2023/03/front-hand-mehndi-design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 12"
  },
  {
     id:5,
     productImage:"https://www.wedlockindia.com/wp-content/uploads/2023/03/front-hand-mehndi-design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 8"
  },
  {
     id:6,
    productImage:"https://www.wedlockindia.com/wp-content/uploads/2023/03/front-hand-mehndi-design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 00"
  },
   {
     id:7,
    productImage:"https://images.herzindagi.info/image/2024/Jan/Intricate-Abstract-Floral-Mehndi-Design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 100"
  },

  {
     id:8,
     
    productImage:"https://cdn0.weddingwire.in/articles/images/7/2/5/1/img_81527/mehndi-designs-amrita-henna-mehndi-designs-full-hand.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 500"
  },
  {
     id:9,
     productImage:"https://www.wedlockindia.com/wp-content/uploads/2023/03/front-hand-mehndi-design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 5,0"
  },
  {
     id:10,
    productImage:"https://www.wedlockindia.com/wp-content/uploads/2023/03/front-hand-mehndi-design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 10"
  },
  {
     id:11,
     productImage:"https://www.wedlockindia.com/wp-content/uploads/2023/03/front-hand-mehndi-design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 5"
  },
  {
     id:12,
    productImage:"https://www.wedlockindia.com/wp-content/uploads/2023/03/front-hand-mehndi-design.jpg",
    productTitlal:" Desigen Mehandi",
    productPrice:"Rs 1"
  },
  
]



const product=productList.find(item=> item.id===Number(id));

  return (
    <div>
        <h1>Detail Page{id}</h1>
        <img src={product.productImage}/>
        <h1>{product.productTitlal}</h1>
        <h2>{product.productPrice}</h2>

      


        
      
    </div>
  )
}

export default DetailPage
