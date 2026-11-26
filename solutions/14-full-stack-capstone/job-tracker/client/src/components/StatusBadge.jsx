import { statusInfo } from '../constants.js';

export default function StatusBadge({ status }) {
  const info = statusInfo(status);
  return (
    <span className={`badge badge-${info.value}`}>
      {info.emoji} {info.label}
    </span>
  );
}
