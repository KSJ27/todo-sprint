import CheckIcon from "@/shared/icons/CheckIcon";
import Button from "@/shared/ui/button/Button";

export default function DeleteItemButton() {
  return (
    <Button
      variant="danger"
      leadingIcon={<CheckIcon color="white" size={16} />}
    >
      삭제하기
    </Button>
  );
}
