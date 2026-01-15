import { Button } from "@/components/base/Button";
import { TextInput } from "@/components/base/TextInput";

export function ExampleForm() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex w-full max-w-md flex-col gap-4">
        <TextInput />
        <Button>Submit</Button>
      </div>
    </div>
  );
}
