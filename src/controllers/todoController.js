import Todo from '../models/Todo.js';

// 모든 할일 조회
export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일 목록을 불러오는데 실패했습니다',
      error: error.message
    });
  }
};

// 특정 할일 조회
export const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '해당 할일을 찾을 수 없습니다'
      });
    }
    
    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일을 불러오는데 실패했습니다',
      error: error.message
    });
  }
};

// 할일 생성
export const createTodo = async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    
    res.status(201).json({
      success: true,
      message: '할일이 생성되었습니다',
      data: todo
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: '할일 생성에 실패했습니다',
      error: error.message
    });
  }
};

// 할일 수정
export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // 업데이트된 문서 반환
        runValidators: true // 스키마 검증 실행
      }
    );
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '해당 할일을 찾을 수 없습니다'
      });
    }
    
    res.status(200).json({
      success: true,
      message: '할일이 수정되었습니다',
      data: todo
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: '할일 수정에 실패했습니다',
      error: error.message
    });
  }
};

// 할일 삭제
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '해당 할일을 찾을 수 없습니다'
      });
    }
    
    res.status(200).json({
      success: true,
      message: '할일이 삭제되었습니다',
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일 삭제에 실패했습니다',
      error: error.message
    });
  }
};

// 완료 상태 토글
export const toggleTodoComplete = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '해당 할일을 찾을 수 없습니다'
      });
    }
    
    todo.completed = !todo.completed;
    await todo.save();
    
    res.status(200).json({
      success: true,
      message: '할일 상태가 변경되었습니다',
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일 상태 변경에 실패했습니다',
      error: error.message
    });
  }
};
