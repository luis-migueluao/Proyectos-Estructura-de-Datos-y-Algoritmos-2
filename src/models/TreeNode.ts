export class TreeNode {
  id: string;
  title: string;
  type: "file" | "folder"; // archivo o carpeta
  path: string;
  children: TreeNode[];
  createdBy: string; // email del usuario que lo creó
  createdAt: Date;
  parentId: string | null;

  constructor(
    title: string,
    type: "file" | "folder",
    path: string,
    createdBy: string,
    parentId: string | null = null
  ) {
    this.id = this.generateId();
    this.title = title;
    this.type = type;
    this.path = path;
    this.children = [];
    this.createdBy = createdBy;
    this.createdAt = new Date();
    this.parentId = parentId;
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  addChild(node: TreeNode): void {
    // Los archivos no pueden tener hijos
    if (this.type === "file") {
      throw new Error("Los archivos no pueden tener hijos");
    }
    this.children.push(node);
  }

  removeChild(nodeId: string): void {
    this.children = this.children.filter((child) => child.id !== nodeId);
  }

  findById(id: string): TreeNode | null {
    if (this.id === id) return this;

    for (const child of this.children) {
      const found = child.findById(id);
      if (found) return found;
    }

    return null;
  }

  toJSON(): any {
    return {
      id: this.id,
      title: this.title,
      type: this.type,
      path: this.path,
      createdBy: this.createdBy,
      createdAt: this.createdAt.getTime(), // Convertir a timestamp
      parentId: this.parentId,
      children: this.children.map((child: TreeNode): any => child.toJSON()),
    };
  }

  static fromJSON(data: any): TreeNode {
    const node = new TreeNode(data.title, data.type, data.path, data.createdBy, data.parentId);
    node.id = data.id;
    // Recuperar fecha desde timestamp
    node.createdAt = new Date(data.createdAt);
    if (data.children) {
      node.children = data.children.map((child: any) => TreeNode.fromJSON(child));
    }
    return node;
  }
}
