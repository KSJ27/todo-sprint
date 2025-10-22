import EditIcon from "@/shared/icons/EditIcon";
import IconButton from "@/shared/ui/button/IconButton";

export default function EditImageButton({ className }: { className: string }) {
  return (
    <IconButton variant="dark" className={className}>
      <EditIcon />
    </IconButton>
  );
}
