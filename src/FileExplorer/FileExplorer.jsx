import React from 'react'

const FileExplorer = ({ jsonData, checked, handlecheckboxClick }) => {
  console.log(checked);

  if (jsonData?.hasChild) {
    return (
      <div style={{ paddingLeft: "18px" }}>

        {/* render the name */}
        <div className='foldername__wrapper'>
          <input type='checkbox' checked={checked?.includes(jsonData?.id)} onChange={(e) => handlecheckboxClick(e, jsonData)} />
          <div>
            {jsonData.name}
          </div>
        </div>

        {/* render the child recursrively */}
        {jsonData.children.map((child) => {
          return <FileExplorer key={child.id} jsonData={child} checked={checked} handlecheckboxClick={handlecheckboxClick} />
        })
        }
      </div>
    )
  }
  else {
    return <div className='wrapper'>
      <input type='checkbox' checked={checked?.includes(jsonData?.id)} onChange={(e) => handlecheckboxClick(e, jsonData)} />
      <div>
        {jsonData.name}
      </div>
    </div>
  }
}

export default FileExplorer
