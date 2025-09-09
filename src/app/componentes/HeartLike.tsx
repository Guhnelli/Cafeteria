'use client'

import { useState } from "react";
import "./HeartLike.css"

export default function HeartLike( {initialcount = 0 } : { initialcount?: number } ) {

    const [count, setCount] =useState(initialcount);

    function countLike(){
        setCount(count + 1);
    }
    
    return(

        <button className='likeBubble' onClick={countLike}>
            <samp>🤍</samp>
            <samp className='counter'>{count}</samp>
        </button>
    );
}