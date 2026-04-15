import { TreeNode } from "../models/TreeNode"

const root = new TreeNode("root", "/")

const profile = new TreeNode("Profile", "/profile")
const messages = new TreeNode("Messages", "#")
messages.addChild(new TreeNode("Person 1", "/messages/person1"))
messages.addChild(new TreeNode("Person 2", "/messages/person2"))

const settings = new TreeNode("Settings", "#")

settings.addChild(new TreeNode("Account", "/settings/account"))
settings.addChild(new TreeNode("Security & Privacy", "/settings/security"))
settings.addChild(new TreeNode("Password", "/settings/password"))
settings.addChild(new TreeNode("Notification", "/settings/notification"))

root.addChild(profile)
root.addChild(messages)
root.addChild(settings)

export default root