import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import { fakeProfiles } from "./data";
import Card from "./Card";
import Search from "./Seach";



function App() {
      const [inputValue, setInputValue] = useState("");

  return (
    <div>  
    <Search profiles={fakeProfiles} inputValue={inputValue} setInputValue={setInputValue}/>
  <Card profiles={fakeProfiles} searchValue={inputValue}/>
    </div>
  );
}



export default App
