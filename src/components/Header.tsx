import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

type HeaderProps = {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
};

export default function Header({ searchTerm, setSearchTerm }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6 gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-primary font-headline whitespace-nowrap">Student Note Book</h1>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search notes, subjects, courses..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </header>
  );
}
