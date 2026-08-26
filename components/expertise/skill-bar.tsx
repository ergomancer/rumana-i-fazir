import { Progress } from "../ui/progress";
import { useEffect, useState } from "react";

export default function SkillBar({
  value,
  isHovered,
}: {
  value: number;
  isHovered: boolean;
}) {
  const [progress, setProgress] = useState(value);
  useEffect(() => {
    setProgress(0);
    isHovered && setProgress(value);
  }, [value, isHovered]);

  return (
    <Progress
      value={progress}
      className={`**:data-[slot=progress-indicator]:bg-blue-600 **:data-[slot=progress-indicator]:transition-all **:data-[slot=progress-indicator]:duration-400 **:data-[slot=progress-indicator]:will-change-auto **:data-[slot=progress-indicator]:ease-out **:data-[slot=progress-track]:h-0.5`}
    ></Progress>
  );
}
