import React from 'react';
import list from '../data';
import '../styles/amazon.css';
import  Cards from'./Cards';


const Amazon = ({handleClick}) => {
  return (
    <div>
        {
      list.map((item)=>(
        <Cards item={item} handleClick={handleClick}/>
      ))
      }
    </div>
  )
}

export default Amazon;
