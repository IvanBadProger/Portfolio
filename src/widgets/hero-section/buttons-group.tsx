import { Button } from "@/shared/ui";

export function ButtonsGroup() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
      <Button asChild size={'xl'}>
        <a href="#projects"> Посмотреть работы </a>
      </Button>
      <Button variant="outline" size={'xl'} asChild>
        <a href="#contacts"> Связаться со мной </a>
      </Button>
    </div>
  )
}