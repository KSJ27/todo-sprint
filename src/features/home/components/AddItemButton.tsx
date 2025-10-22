import PlusIcon from "@/shared/icons/PlusIcon";
import Button from "@/shared/ui/button/Button";

export default function AddItemButton({
  disabled = false,
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <Button
      disabled={disabled}
      variant={disabled ? "secondary" : "primary"}
      hideTextOnMobile={true}
      leadingIcon={<PlusIcon color={disabled ? "var(--slate-900)" : "white"} />}
    >
      추가하기
    </Button>
  );
}
