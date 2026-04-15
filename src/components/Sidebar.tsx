import MenuItem from "./MenuItem"
import root from "../data/menuData"

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Menú</h2>
      <ul>
        {root.children.map((node, index) => (
          <MenuItem key={index} node={node} />
        ))}
      </ul>
    </div>
  )
}

export default Sidebar