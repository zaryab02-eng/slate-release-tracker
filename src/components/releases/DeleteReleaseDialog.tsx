import * as Alert from "@radix-ui/react-alert-dialog";

interface Props {
  title: string;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteReleaseDialog({
  title,
  onClose,
  onConfirm,
}: Props) {
  return (
    <Alert.Root open onOpenChange={(open) => !open && onClose()}>
      <Alert.Portal>
        <Alert.Overlay className="overlay" />
        <Alert.Content className="modal">
          <Alert.Title className="font-display text-2xl break-words">
            Delete “{title}”?
          </Alert.Title>
          <Alert.Description className="mt-2 text-muted">
            This removes it from this browser. You can’t undo it.
          </Alert.Description>
          <div className="mt-6 flex justify-end gap-2">
            <Alert.Cancel className="btn">Cancel</Alert.Cancel>
            <Alert.Action className="btn btn-primary" onClick={onConfirm}>
              Delete release
            </Alert.Action>
          </div>
        </Alert.Content>
      </Alert.Portal>
    </Alert.Root>
  );
}
