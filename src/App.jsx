
import { useState } from 'react'
import './App.css'
import FileExplorer from './FileExplorer/FileExplorer'
import jsonData from './Utils'

function App() {

  const [checked, setchecked] = useState([])

  const collectDescendantIds = (node) => {
    const descendants = [node.id]

    if (node.hasChild && node.children.length) {
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i]
        const childIds = collectDescendantIds(child)
        descendants.push(...childIds)
      }
    }
    return descendants
  }

  const handlecheckboxClick = (e, jsonObjdata) => {
    const isChecked = e.target.checked
    if (isChecked === false) {
      console.log(jsonObjdata?.id, 'motyaa')
      console.log(checked)
      console.log(jsonObjdata.id)
      const Ids = collectDescendantIds(jsonObjdata)
      setchecked((prev) => {
        return prev.filter((id) => !Ids.includes(id))
      })
      return
    }
    else {
      if (jsonObjdata.hasChild) {
        let Ids = collectDescendantIds(jsonObjdata)
        console.log(Ids, 'ids');

        setchecked((prev) => {
          return Array.from(new Set([...prev, ...Ids]))
        })

        jsonObjdata.children.forEach((child) => {
          handlecheckboxClick(e, child)
        })
      }
      else {
        setchecked((prev) => {
          return [...prev, jsonObjdata?.id]
        })
      }
    }
  }

  return (
    <div className="App">
      <h1>File Explorer</h1>
      <FileExplorer jsonData={jsonData} checked={checked} handlecheckboxClick={handlecheckboxClick} />
    </div>
  )
}

export default App
