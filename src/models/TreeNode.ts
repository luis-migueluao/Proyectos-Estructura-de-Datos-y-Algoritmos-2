export class TreeNode {
  title: string
  path: string
  children: TreeNode[]

  constructor(title: string, path: string) {
    this.title = title
    this.path = path
    this.children = []
  }

  addChild(node: TreeNode) {
    this.children.push(node)
  }
}