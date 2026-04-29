import { Graph as D3Graph } from "react-d3-graph";

type Props = {
  data: any;
};

export const GraphView = ({ data }: Props) => {
  // Distribuir nodos aislados en círculo
  const distributeNodes = (graphData: any) => {
    if (!graphData || !graphData.nodes) return graphData;
    
    // Encontrar nodos que NO tienen conexiones
    const connectedNodeIds = new Set<string>();
    if (graphData.links) {
      graphData.links.forEach((link: any) => {
        connectedNodeIds.add(link.source);
        connectedNodeIds.add(link.target);
      });
    }
    
    const isolatedNodes = graphData.nodes.filter(
      (node: any) => !connectedNodeIds.has(node.id)
    );
    
    if (isolatedNodes.length === 0) return graphData;
    
    // Distribuir nodos aislados en círculo
    const radius = 150;
    const centerX = 475;
    const centerY = 250;
    
    const nodesWithPositions = graphData.nodes.map((node: any, index: number) => {
      if (!connectedNodeIds.has(node.id)) {
        // Es un nodo aislado, darle posición fija en círculo
        const isolatedIndex = isolatedNodes.indexOf(node);
        const angle = (isolatedIndex / isolatedNodes.length) * 2 * Math.PI;
        return {
          ...node,
          fx: centerX + radius * Math.cos(angle),
          fy: centerY + radius * Math.sin(angle),
        };
      }
      return node;
    });
    
    return {
      ...graphData,
      nodes: nodesWithPositions,
    };
  };

  const processedData = distributeNodes(data);

  const config = {
    directed: false,
    height: 500,
    width: 950,

    nodeHighlightBehavior: true,

    node: {
      size: 400,
      fontSize: 12,
    },

    link: {
      highlightColor: "blue",
    },

    d3: {
      gravity: -300,
      linkLength: 200,
      linkStrength: 0.8,
    },

    panAndZoom: true,
    zoom: 1.2,
  };

  return (
    <div
      style={{
        borderRadius: "8px",
        padding: "10px",
        boxShadow: "0 8px 16px rgba(0, 0, 0, 0.25)",
        margin: "20px auto",
        width: "90%",
      }}    
    >
      <D3Graph id="graph" data={processedData} config={config} />
    </div>
  );
};