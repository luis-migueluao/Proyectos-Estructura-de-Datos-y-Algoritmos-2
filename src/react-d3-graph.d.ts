declare module "react-d3-graph" {
  import * as React from "react";

  interface GraphConfig {
    nodeHighlightBehavior?: boolean;
    node?: {
      color?: string;
      size?: number;
      highlightStrokeColor?: string;
      [key: string]: any;
    };
    link?: {
      highlightColor?: string;
      [key: string]: any;
    };
    height?: number;
    width?: number;
    [key: string]: any;
  }

  interface GraphData {
    nodes?: Array<{ id: string; [key: string]: any }>;
    links?: Array<{ source: string; target: string; [key: string]: any }>;
  }

  interface GraphProps {
    id: string;
    data: GraphData;
    config?: GraphConfig;
    onClickNode?: (nodeId: string) => void;
    onClickLink?: (source: string, target: string) => void;
  }

  export const Graph: React.ComponentType<GraphProps>;
}
