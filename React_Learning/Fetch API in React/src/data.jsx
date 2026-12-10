import React from 'react'

const Data = ({ title, des }) => {
  return (
    <>
      <div className="card">
        <div className="card-content">
          <h1 className='title'>{title}</h1>
          <p>{des}</p>
        </div>
      </div>
    </>
  );
}

export default Data

