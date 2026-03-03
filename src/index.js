import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import todoRoutes from './routes/todoRoutes.js';

// 환경 변수 로드
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// 미들웨어
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB 연결
const connectDB = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/vibecoding';
    
    // MongoDB Atlas 연결을 위한 옵션 설정
    const options = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };
    
    await mongoose.connect(MONGO_URI, options);
    
    console.log('✅ MongoDB 연결 성공');
  } catch (error) {
    console.error('❌ MongoDB 연결 실패:', error.message);
    console.error('전체 에러:', error);
    process.exit(1);
  }
};

// 기본 라우트
app.get('/', (req, res) => {
  res.json({
    message: 'VibeCoding API 서버가 실행중입니다! 🚀',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Health check 엔드포인트
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    uptime: process.uptime(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// API 라우트
app.use('/api/todos', todoRoutes);

// 404 에러 핸들러
app.use((req, res) => {
  res.status(404).json({ error: '요청하신 경로를 찾을 수 없습니다.' });
});

// 전역 에러 핸들러
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: '서버 내부 오류가 발생했습니다.',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// MongoDB 연결 후 서버 시작
connectDB().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ 서버가 포트 ${PORT} 에서 실행중입니다.`);
    console.log(`📝 환경: ${process.env.NODE_ENV || 'development'}`);
  });
});
