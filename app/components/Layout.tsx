import { ReactNode } from "react";
import Title from "./Title";

export default function Layout({
  title,
  children,
}: {
  title: string;
  children: Array<ReactNode> | ReactNode;
}) {
  return (
    <div
      className={`flex justify-center items-center h-screen bg-linear-to-r
        from-blue-500 to-purple-500 text-white`}
    >
      <div className="flex flex-col w-2/3 bg-white text-gray-800 rounded-md">
        <Title>{title}</Title>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
