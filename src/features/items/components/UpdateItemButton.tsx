import CheckIcon from "@/shared/icons/CheckIcon";
import Button from "@/shared/ui/button/Button";

export default function UpdateItemButton() {
  return (
    <Button
      variant="accent"
      leadingIcon={<CheckIcon color="var(--slate-900)" size={16} />}
    >
      수정 완료
    </Button>
  );
}
