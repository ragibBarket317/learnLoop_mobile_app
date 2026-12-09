import { useState } from "react";

import { ActionMenu, type ActionMenuItem } from "@/components/ui/action-menu";
import { useAction } from "@/hooks/use-action";
import { updateBook } from "../../api";
import type { Book, BookStatus } from "../../types";
import { DeleteBookDialog } from "./delete-book-dialog";

type BookActionsMenuProps = {
  book: Book;
  onChanged: () => void;
};

export function BookActionsMenu({ book, onChanged }: BookActionsMenuProps) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { run } = useAction(onChanged);

  function changeStatus(status: BookStatus, message: string) {
    run(() => updateBook(book.id, { status }), message);
  }

  const items: ActionMenuItem[] = [];
  if (book.status === "reading") {
    items.push({ label: "Pause", icon: "pause-outline", onPress: () => changeStatus("paused", "বই একটু বিশ্রামে 😴") });
  } else {
    items.push({
      label: "Mark as reading",
      icon: "play-outline",
      onPress: () => changeStatus("reading", "আবার পড়া শুরু! 📖"),
    });
  }
  if (book.status !== "finished") {
    items.push({
      label: "Mark as finished",
      icon: "checkmark-circle-outline",
      onPress: () => changeStatus("finished", "বই শেষ! তুমি তো বইপোকা 🐛"),
    });
  }
  items.push({ label: "Delete book", icon: "trash-outline", destructive: true, onPress: () => setIsDeleteOpen(true) });

  return (
    <>
      <ActionMenu label="Book options" items={items} />
      <DeleteBookDialog book={book} open={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} />
    </>
  );
}
