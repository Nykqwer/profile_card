import React, { useState } from "react";
import "./App.css";


function Card({searchValue, profiles}){

    const [currentPage, setCurrentPage] = useState(1);
  const profilesPerPage = 3; 

  // Filter profiles based on search
  const filteredProfiles = profiles.filter(profile =>
    !searchValue ||
    profile.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  // Calculate pagination
  const totalProfiles = filteredProfiles.length;
  const totalPages = Math.ceil(totalProfiles / profilesPerPage);
  const startIndex = (currentPage - 1) * profilesPerPage;
  const endIndex = startIndex + profilesPerPage;
  const displayedProfiles = filteredProfiles.slice(startIndex, endIndex);


  
     return (
<div  className="card-container">
    {displayedProfiles.map(data => (
    <div className="card" key={data.id} id={data.id}>

      <img className="avatar" src={data.avatar} alt={data.name}/>
      <div className="data">
        <div style={{color: "black"}}>
            <h2 style={{fontWeight: "bold"}}>{data.name}</h2>
        <p>{data.description}</p>
   </div>

    <div className="skill-list">
            {data.skills.map((skill,i)=>(
            <div className="skill" style={{backgroundColor: skill.color}} key={i}>
            {skill.skill}
            {skill.level === "advanced"? "💪" 
            : skill.level === "intermediate" ? "👍"
            : skill.level === "beginner" ? "👶" : ""}
            </div>
            ))}
    </div>
           
      </div>

    </div>
     ))}


       {/* Pagination buttons */}
      <div style={{ marginTop: "1rem" }}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            style={{
              margin: "0 5px",
              background: currentPage === page ? "blue" : "gray",
              color: "white",
              padding: "5px 10px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );

}



export default Card;