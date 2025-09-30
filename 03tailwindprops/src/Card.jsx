import React from 'react';

function Card({userName, lastName}) {
    return (
    <div>
        <p>UserName: {userName}  {lastName || "Painuly"}</p>
        <p></p>
    </div>
    )
}

export default Card;