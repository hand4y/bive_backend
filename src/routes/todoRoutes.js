import express from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodoComplete
} from '../controllers/todoController.js';

const router = express.Router();

// GET /api/todos - 모든 할일 조회
router.get('/', getAllTodos);

// GET /api/todos/:id - 특정 할일 조회
router.get('/:id', getTodoById);

// POST /api/todos - 할일 생성
router.post('/', createTodo);

// PUT /api/todos/:id - 할일 수정
router.put('/:id', updateTodo);

// DELETE /api/todos/:id - 할일 삭제
router.delete('/:id', deleteTodo);

// PATCH /api/todos/:id/toggle - 완료 상태 토글
router.patch('/:id/toggle', toggleTodoComplete);

export default router;
