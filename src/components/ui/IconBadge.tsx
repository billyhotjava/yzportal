import Icon from "./Icon";

/** PPT 风格的实心圆形图标；color 传入 bg-* 类名 */
export default function IconBadge({
  name,
  color = "bg-primary",
  size = "md",
}: {
  name: string;
  color?: string;
  size?: "md" | "lg";
}) {
  const box = size === "lg" ? "w-14 h-14" : "w-11 h-11";
  const icon = size === "lg" ? "w-6 h-6" : "w-5 h-5";
  return (
    <div className={`${box} ${color} shrink-0 rounded-full text-white flex items-center justify-center`}>
      <Icon name={name} className={icon} />
    </div>
  );
}
