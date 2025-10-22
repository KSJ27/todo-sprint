import PlusIcon from "@/shared/icons/PlusIcon";
import IconButton from "@/shared/ui/button/IconButton";

export default function UploadImageButton({
  className,
}: {
  className: string;
}) {
  return (
    <IconButton variant="white" className={className}>
      <PlusIcon color="var(--slate-500)" />
    </IconButton>
  );
}
