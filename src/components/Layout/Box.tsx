import type { BoxProps } from "../../types/creator";

export default function Box ({
  children,
  isOpen,
  onToggle
}: BoxProps) {
  return (
    <div className="box">
            <button
              className="btn-toggle"
              onClick={onToggle}
              >
              {isOpen ? '-' : '+'}
            </button>
            {isOpen && children }
          </div>
  );
}