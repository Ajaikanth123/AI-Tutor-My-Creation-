import Image from "next/image";

import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <div className="hidden h-20 w-full border-t-2 border-slate-200 p-2 lg:block">
      <div className="mx-auto flex h-full max-w-screen-lg items-center justify-evenly">
        <Button size="lg" variant="ghost" className="w-full cursor-default">
          <Image
            src="/physics.svg"
            alt="Physics"
            height={32}
            width={40}
            className="mr-4 rounded-md"
          />
          Physics
        </Button>

        <Button size="lg" variant="ghost" className="w-full cursor-default">
          <Image
            src="/chemistry.svg"
            alt="Chemistry"
            height={32}
            width={40}
            className="mr-4 rounded-md"
          />
          Chemistry
        </Button>

        <Button size="lg" variant="ghost" className="w-full cursor-default">
          <Image
            src="/english.svg"
            alt="Communicative English"
            height={32}
            width={40}
            className="mr-4 rounded-md"
          />
          Communicative English
        </Button>

        <Button size="lg" variant="ghost" className="w-full cursor-default">
          <Image
            src="/mathematics.svg"
            alt="Engineering Mathematics"
            height={32}
            width={40}
            className="mr-4 rounded-md"
          />
          Engineering Mathematics
        </Button>

        <Button size="lg" variant="ghost" className="w-full cursor-default">
          <Image
            src="/tamil.svg"
            alt="Tamil"
            height={32}
            width={40}
            className="mr-4 rounded-md"
          />
          Tamil
        </Button>

        <Button size="lg" variant="ghost" className="w-full cursor-default">
          <Image
            src="/programming.svg"
            alt="C Programming"
            height={32}
            width={40}
            className="mr-4 rounded-md"
          />
          C Programming
        </Button>
      </div>
    </div>
  );
};
