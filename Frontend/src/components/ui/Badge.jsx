import { statusStyles } from "../../lib/theme";

export default function Badge({ status, children, className = "" }) {
  const style = statusStyles[status] || statusStyles.inactive;
  return (
    <span className={`chip capitalize ${style} ${className}`}>
      {children || status}
    </span>
  );
}
