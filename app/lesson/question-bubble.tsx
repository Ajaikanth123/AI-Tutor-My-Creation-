import { SriShanmughaLogo } from "@/components/sri-shanmugha-logo";

type QuestionBubbleProps = {
  question: string;
};

export const QuestionBubble = ({ question }: QuestionBubbleProps) => {
  return (
    <div className="mb-6 flex items-center gap-x-4">
      <div className="hidden lg:block">
        <SriShanmughaLogo size="xl" variant="icon-only" />
      </div>
      <div className="block lg:hidden">
        <SriShanmughaLogo size="lg" variant="icon-only" />
      </div>

      <div className="relative rounded-xl border-2 border-border bg-card px-4 py-2 text-sm lg:text-base text-neutral-200">
        {question}

        <div
          className="absolute -left-3 top-1/2 h-0 w-0 -translate-y-1/2 rotate-90 transform border-x-8 border-t-8 border-x-transparent"
          aria-hidden
        />
      </div>
    </div>
  );
};
