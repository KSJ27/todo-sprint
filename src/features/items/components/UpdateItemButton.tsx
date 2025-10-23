import CheckIcon from "@/shared/icons/CheckIcon";
import Button from "@/shared/ui/button/Button";

interface UpdateItemButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function UpdateItemButton({
  onClick,
  disabled = false,
}: UpdateItemButtonProps) {
  return (
    <Button
      variant="accent"
      leadingIcon={<CheckIcon color="var(--slate-900)" size={16} />}
      onClick={onClick}
      disabled={disabled}
    >
      {disabled ? "수정 중..." : "수정 완료"}
    </Button>
  );
}
