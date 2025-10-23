import { useRef } from "react";
import PlusIcon from "@/shared/icons/PlusIcon";
import IconButton from "@/shared/ui/button/IconButton";

interface UploadImageInputProps {
  className: string;
  onImageSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function UploadImageInput({
  className,
  onImageSelect,
}: UploadImageInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onImageSelect}
        style={{ display: "none" }}
      />
      <IconButton variant="white" className={className} onClick={handleClick}>
        <PlusIcon color="var(--slate-500)" />
      </IconButton>
    </>
  );
}
