import React, { useState } from 'react';
import { Trash2, Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

interface TaskTrackerProps {
  onTasksChange?: (tasks: Task[]) => void;
}

export default function TaskTracker({ onTasksChange }: TaskTrackerProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTask = () => {
    if (inputValue.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        title: inputValue,
        completed: false,
        createdAt: new Date(),
      };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);
      setInputValue('');
      onTasksChange?.(updatedTasks);
    }
  };

  const toggleTask = (id: string) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    onTasksChange?.(updatedTasks);
  };

  const deleteTask = (id: string) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    onTasksChange?.(updatedTasks);
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-blue-200 p-4 md:p-8 shadow-lg">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">مهام اليوم</h2>
      <p className="text-sm md:text-base text-slate-600 mb-6">حدد مهامك لهذا اليوم وأكملها واحدة تلو الأخرى</p>

      {totalCount > 0 && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs md:text-sm font-semibold text-slate-700">
              {completedCount} من {totalCount} مهام
            </span>
            <span className={`text-xs md:text-sm font-bold ${completionPercentage === 100 ? 'text-green-600' : 'text-blue-600'}`}>
              {completionPercentage}%
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-3">
            <div
              className={`h-full rounded-full transition-all duration-300 ${completionPercentage === 100 ? 'bg-green-500' : 'bg-blue-600'}`}
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-6">
        <Input
          type="text"
          placeholder="أضف مهمة جديدة..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-3 md:px-4 py-2 border-2 border-slate-300 rounded-lg focus:border-red-600 focus:outline-none text-sm md:text-base"
        />
        <Button
          onClick={addTask}
          className="bg-red-600 hover:bg-red-700 text-white px-4 md:px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all text-sm md:text-base"
        >
          <Plus size={18} className="md:w-5 md:h-5" /> إضافة
        </Button>
      </div>

      <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
        {tasks.length === 0 ? (
          <p className="text-slate-500 text-center py-8 text-sm md:text-base">لا توجد مهام حتى الآن. ابدأ بإضافة مهمة!</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-3 md:p-4 rounded-lg border-2 transition-all ${task.completed ? 'bg-green-50 border-green-200 opacity-75' : 'bg-slate-50 border-slate-200 hover:border-red-300'}`}
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`flex-shrink-0 w-5 md:w-6 h-5 md:h-6 rounded-lg border-2 flex items-center justify-center transition-all ${task.completed ? 'bg-green-500 border-green-500' : 'border-slate-300 hover:border-red-600'}`}
              >
                {task.completed && <Check size={14} className="md:w-4 md:h-4 text-white" />}
              </button>
              <span className={`flex-1 font-medium text-sm md:text-base ${task.completed ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                {task.title}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="flex-shrink-0 text-slate-400 hover:text-red-600 transition-colors"
              >
                <Trash2 size={16} className="md:w-5 md:h-5" />
              </button>
            </div>
          ))
        )}
      </div>

      {totalCount > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-blue-50 rounded-lg p-4 border-l-4 border-red-600">
          {completionPercentage === 100 ? (
            <p className="text-green-700 font-semibold text-sm md:text-base">🎉 ممتاز! أكملت جميع مهامك اليوم!</p>
          ) : completionPercentage >= 50 ? (
            <p className="text-blue-700 font-semibold text-sm md:text-base">💪 في منتصف الطريق! استمر بقوة!</p>
          ) : (
            <p className="text-red-700 font-semibold text-sm md:text-base">⚡ لديك طريق طويل أمامك. ركز الآن!</p>
          )}
        </div>
      )}
    </div>
  );
}
