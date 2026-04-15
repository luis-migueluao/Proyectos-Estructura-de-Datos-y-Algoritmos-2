import Tree from "react-d3-tree";
import { useRef, useEffect, useState } from "react";

type Props = {
  data: any;
};

export const TreeView = ({ data }: Props) => {
  const treeContainer = useRef<HTMLDivElement>(null);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (treeContainer.current) {
      const dimensions = treeContainer.current.getBoundingClientRect();
      setTranslate({
        x: dimensions.width / 2,
        y: 50, // altura inicial
      });
    }
  }, []);

  return (
    <div
      ref={treeContainer}
      className="border rounded p-3 bg-light"
      style={{ width: "100%", height: "500px" }}
    >
      <Tree data={data} translate={translate} orientation="vertical" />
    </div>
  );
};