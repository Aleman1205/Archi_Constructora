export default function Container({ as: Tag = "div", className = "", children }) {
  return <Tag className={`content-grid ${className}`.trim()}>{children}</Tag>;
}
