import PlusIcon from "@/shared/icons/PlusIcon";
import Button from "@/shared/ui/button/Button";
import buttonStyles from "@/shared/ui/button/Button.module.css";

export default function AddButton({
  disabled = false,
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <Button
      className={disabled ? buttonStyles.v_secondary : buttonStyles.v_primary}
      disabled={disabled}
      hideTextOnMobile={true}
      leadingIcon={<PlusIcon color={disabled ? "var(--slate-900)" : "white"} />}
    >
      추가하기
    </Button>
  );
}
