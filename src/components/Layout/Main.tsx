import type { MainProps } from "../../types/creator";

export default function Main ({
  children,
}: MainProps) {
  
  return (
    <main className="main">
      {children}
    </main>
  );
}