import logo from './logo.svg';
import './App.css';
import { use, useState } from 'react';
import { UC, LC, NC, SC } from './data/PassChar';

function App() {
 
  
let [uppercase, setUppercase]=useState(false)
let [lowercase, setLowercase]=useState(false)
let [number, setNumber]=useState(false)
let [symbols, setSymbols]=useState(false)
let [passwordlen, setPasswordlen]=useState(10)
let [fPass, setPass]=useState('')

let createPassword=()=>{

let finalPass=' '

let charSet=''
if (uppercase || lowercase || number || symbols){
  if(uppercase)charSet+=UC;
  if(lowercase) charSet+=LC;
  if(number) charSet+=NC;
  if(symbols) charSet+=SC
  for(let i=0;i<passwordlen;i++){
     finalPass+=charSet.charAt(Math.floor(Math.random()*charSet.length))
  }

 setPass(finalPass)
}
else{
  alert("Please Select One CheckBox....!")
}
}

let copyPass = () => {
  navigator.clipboard.writeText(fPass);
  alert("🔐 Password Copied!");
}

  return (
    <>
       <div className='passwordBox'>
           <h2>🔐 Password Generator</h2>

           <div className='passwordBoxin'>
            <input type='text' value={fPass} readOnly  /> <button onClick={copyPass} >Copy</button>
           </div>

            <div className='passlength'>
              <lable>Password Length</lable>
              <input type='number' max={20} min={10} value={passwordlen} onChange={(event)=>setPasswordlen(event.target.value)} />
            </div>

            <div className='passlength'>
              <lable>Including Upercase letters</lable>
              <input type='checkbox' checked={uppercase} onChange={()=>setUppercase(!uppercase)} />
            </div>

            <div className='passlength'>
              <lable>Including Lowercase letters</lable>
              <input type='checkbox' checked={lowercase} onChange={()=>setLowercase(!lowercase)} />
            </div>

            <div className='passlength'>
              <lable>Including Numbers</lable>
              <input type='checkbox' checked={number} onChange={()=>setNumber(!number)} />
            </div>

            <div className='passlength'>
              <lable>Including symboles</lable>
              <input type='checkbox' checked={symbols} onChange={()=>setSymbols(!symbols)} />
            </div>

            <button className='btn' onClick={createPassword}>Generate Password</button>

       </div>
    </>
  );
}

export default App;
