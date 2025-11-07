import type { Note } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";

type NoteCardProps = {
  note: Note;
  onEdit: () => void;
  onDelete: () => void;
};

export default function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  const createdAt = new Date(note.createdAt);

  return (
    <Card 
      onClick={onEdit}
      className="flex flex-col bg-card hover:shadow-lg transition-shadow duration-300 ease-in-out cursor-pointer"
    >
      <CardHeader>
        <CardTitle className="truncate font-headline">{note.title}</CardTitle>
        <CardDescription>
          {formatDistanceToNow(createdAt, { addSuffix: true })}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{note.subject}</Badge>
          <Badge variant="outline">{note.course}</Badge>
        </div>
        <p className="line-clamp-4 text-sm text-muted-foreground">
          {note.content}
        </p>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 pt-4">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive hover:text-destructive z-10"
              aria-label="Delete note"
              onClick={(e) => e.stopPropagation()}
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete this
                note.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onDelete} className="bg-destructive hover:bg-destructive/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
