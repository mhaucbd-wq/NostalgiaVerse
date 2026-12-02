import { SparkIcon } from "./icons";

export function DemoNotice({ message }: { message: string }) {
  return (
    <div className="border-b border-line bg-lavender/12">
      <div className="mx-auto flex max-w-[1440px] items-start gap-3 px-4 py-2.5 text-xs leading-5 text-muted sm:px-6 lg:px-8">
        <SparkIcon size={15} className="mt-0.5 shrink-0 text-orange" />
        <p>{message}</p>
      </div>
    </div>
  );
}