import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, '할일 제목은 필수입니다'],
      trim: true,
      maxlength: [100, '제목은 100자를 초과할 수 없습니다']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, '설명은 500자를 초과할 수 없습니다']
    },
    completed: {
      type: Boolean,
      default: false
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    dueDate: {
      type: Date
    }
  },
  {
    timestamps: true // createdAt, updatedAt 자동 생성
  }
);

// 모델 생성
const Todo = mongoose.model('Todo', todoSchema);

export default Todo;
