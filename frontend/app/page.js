'use client'

import { Button } from "@/components/ui/button";
import { Square, CheckSquare, Squircle, CalendarDays, Calendar, SquarePen, Trash2, MoreHorizontal } from "lucide-react";
import { useState } from "react";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function Home() {
  // Пример данных задач
  const tasks = [
    {
      id: 1,
      title: "Купить хлеб",
      dueDate: "2023-09-27",
      category: "Покупки"
    },
    {
      id: 2,
      title: "Закончить отчет",
      dueDate: "2023-09-30",
      category: "Работа"
    },
    {
      id: 3,
      title: "Позвонить другу",
      category: "Личное"
    }
  ];

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex flex-col gap-2">
        {tasks.map(task => (
          <ListItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

function ListItem({ task }) {
  const [isCompleted, setIsCompleted] = useState(false);

  const toggleCompletion = () => {
    setIsCompleted(!isCompleted);
  };

  return (
    <div className={`p-2 bg-card rounded-md shadow-2xl ${isCompleted ? "opacity-75" : ""}`}>
      <div className="grid grid-cols-[auto_1fr]">
        <Button variant="ghost">
          <Squircle />
        </Button>
        <div className="grid grid-cols-[1fr_auto] gap-2 items-center">
          <Button className="my-auto justify-start" variant="ghost">{task.title}</Button>
          <div className="mr-4 hover:text-accent-foreground">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <MoreHorizontal />
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="start">
                <DropdownMenuItem variant="outline">
                  <SquarePen className="text-[inherit]" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive">
                  <Trash2 />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div></div>
        {task.dueDate && (
          <div className="flex justify-between mb-2">
            <Button className="flex items-center gap-1 text-foreground text-sm" variant="ghost">
              <Calendar className="size-4" />
              <span>{task.dueDate}</span>
            </Button>
          </div>
        )}
      </div>
    </div >
  );
}

