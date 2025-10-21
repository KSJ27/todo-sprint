import PlusIcon from "@/shared/icons/PlusIcon";
import IconButton from "@/shared/ui/button/IconButton";

export default function UploadImageButton() {
  return (
    <IconButton variant="white">
      <PlusIcon color="var(--slate-500)" />
    </IconButton>
  );
}
