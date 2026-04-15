import { useState } from "react"
import Checkbox from "./Components/Formulaires/Checkbox"
// import {ProductRow} from "./Components/products/productRow"
// import {ProductCategoryRow} from './Components/products/ProductCategoryRow'

const PRODUCTS = [
  { category: 'Fruits' , price:"1€" , stocked:true , name:'Apple'},
  { category: 'Fruits' , price:"1€" , stocked:true , name:'Dragonfruit'},
  { category: 'Fruits' , price:"2€" , stocked:false , name:'Passionfruit'},
  { category: 'Vegetables' , price:"2€" , stocked:true , name:'Spinach'},
  { category: 'Vegetables' , price:"4€" , stocked:false , name:'Pumpkin'},
  { category: 'Vegetables' , price:"1€" , stocked:true , name:'Peas'}
]
function App() {

  const [showStockedOnly , setShowStockedOnly] = useState(false) 
  const [search , setSearch] = useState('')

  const visibleProduits = PRODUCTS.filter(produit => {
    if(showStockedOnly && !produit.stocked){
      return false
    }
    if(search && !produit.name.includes(search)){
      return false 
    }
    return true
  })

  return <div className='container my-3'>
     <SearchBar 
     showStockedOnly={showStockedOnly} 
     onStockedShowOnly={setShowStockedOnly} 
     search={search}
     onChangeSearch={setSearch}
    />
     <ProductTable produits={visibleProduits} />
    </div>
  
}


function SearchBar({showStockedOnly , onStockedShowOnly ,search ,onChangeSearch}){
    return <div>
      <div className='mb-3'>
        <Input 
        value={search} 
        onChange={onChangeSearch} 
        placeholder='Rechercher...' />
        <Checkbox 
        id='stocked' 
        checked={showStockedOnly} 
        onChange={onStockedShowOnly} 
        label = "N'affichez que les produits disponible en stock..."/> 
      </div>
    </div>
}

function ProductCategoryRow({name}){


  return <tr>
      <td colspan={2} ><h4>{name}</h4></td>
  </tr>
}
function ProductRow({product}){
  const style = product.stocked ?undefined : {color:'red'}
  return <tr>
      <td style={style}>{product.name}</td>
      <td>{product.price} </td>
  </tr>
}
function ProductTable({produits}){
  const rows = []
  let lastCategory = null 

  for( let produit of produits){
    if(produit.category !== lastCategory){
      rows.push(<ProductCategoryRow key={produit.category} name={produit.category}/>)
    }
    lastCategory = produit.category
    rows.push(<ProductRow  key={produit.name}  product={produit}/>)
  } 

  return <table className='table'>
    <thead>
      <tr>
        <th>Name</th>
        <th>Price</th>
      </tr>
    </thead>
    <tbody>
      {rows}
    </tbody>
  </table>
}
function Input({placeholder , value , onChange}){

  return <div>
      <input type = 'text'
      className="form-control"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      
      />
  </div>
}
export default App
