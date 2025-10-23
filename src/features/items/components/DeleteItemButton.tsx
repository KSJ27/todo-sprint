import CheckIcon from "@/shared/icons/CheckIcon";
import Button from "@/shared/ui/button/Button";

interface DeleteItemButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function DeleteItemButton({
  onClick,
  disabled = false,
}: DeleteItemButtonProps) {
  return (
    <Button
      variant="danger"
      leadingIcon={<CheckIcon color="white" size={16} />}
      onClick={onClick}
      disabled={disabled}
    >
      {disabled ? "삭제 중..." : "삭제하기"}
    </Button>
  );
}
