import { useRef } from "react";
import EditIcon from "@/shared/icons/EditIcon";
import IconButton from "@/shared/ui/button/IconButton";

interface EditImageInputProps {
  className: string;
  onImageSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function EditImageInput({
  className,
  onImageSelect,
}: EditImageInputProps) {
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
      <IconButton variant="dark" className={className} onClick={handleClick}>
        <EditIcon />
      </IconButton>
    </>
  );
}
