import { useState } from "react"
import { TreeNode } from "../models/TreeNode"
import { useNavigate } from "react-router-dom"

interface Props {
  node: TreeNode
}

const MenuItem = ({ node }: Props) => {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const hasChildren = node.children.length > 0

  const handleClick = () => {
    if (hasChildren) {
      setOpen(!open)
    } else {
      navigate(node.path)
    }
  }

  return (
    <li>
      <div
        onClick={handleClick}
        style={{
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{node.title}</span>
        {hasChildren && <span>{open ? "-" : "+"}</span>}
      </div>

      {hasChildren && open && (
        <ul>
          {node.children.map((child, index) => (
            <MenuItem key={index} node={child} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default MenuItem