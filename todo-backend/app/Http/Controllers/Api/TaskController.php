<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    /**
     * Display a listing of the user's tasks.
     */
    public function index(Request $request)
    {
        $tasks = $request->user()
            ->tasks()
            ->latest()
            ->paginate(10);

        return response()->json($tasks);
    }

    /**
     * Store a newly created task.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => [
                'required',
                'string',
                'max:255',
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'priority' => [
                'required',
                'in:low,medium,high',
            ],

            'status' => [
                'nullable',
                'in:pending,in_progress,completed',
            ],

            'due_date' => [
                'nullable',
                'date',
            ],
        ]);

        $task = $request->user()
            ->tasks()
            ->create($validated);

        return response()->json([
            'message' => 'Task created successfully',
            'data' => $task,
        ], 201);
    }

    /**
     * Display one task.
     */
    public function show(Request $request, Task $task)
    {
        $this->checkOwnership($request, $task);

        return response()->json([
            'data' => $task,
        ]);
    }

    /**
     * Update a task.
     */
    public function update(
        Request $request,
        Task $task
    ) {
        $this->checkOwnership($request, $task);

        $validated = $request->validate([
            'title' => [
                'sometimes',
                'required',
                'string',
                'max:255',
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'priority' => [
                'sometimes',
                'required',
                'in:low,medium,high',
            ],

            'status' => [
                'sometimes',
                'required',
                'in:pending,in_progress,completed',
            ],

            'due_date' => [
                'nullable',
                'date',
            ],
        ]);

        // If task is completed, save completion time.
        if (
            isset($validated['status']) &&
            $validated['status'] === 'completed'
        ) {
            $validated['completed_at'] = now();
        }

        // If task is reopened, clear completion time.
        if (
            isset($validated['status']) &&
            $validated['status'] !== 'completed'
        ) {
            $validated['completed_at'] = null;
        }

        $task->update($validated);

        return response()->json([
            'message' => 'Task updated successfully',
            'data' => $task->fresh(),
        ]);
    }

    /**
     * Delete a task.
     */
    public function destroy(
        Request $request,
        Task $task
    ) {
        $this->checkOwnership($request, $task);

        $task->delete();

        return response()->json([
            'message' => 'Task deleted successfully',
        ]);
    }

    /**
     * Check whether the task belongs to the logged-in user.
     */
    private function checkOwnership(
        Request $request,
        Task $task
    ) {
        abort_unless(
            $task->user_id === $request->user()->id,
            403,
            'You are not authorized to access this task.'
        );
    }
}