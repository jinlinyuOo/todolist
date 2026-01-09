import React from 'react'
import { Row, Col, Card, Divider } from 'antd'
import './TodoList.css'
import TodoItem from './TodoItem'
import { useSelector } from 'react-redux'
import type { RootState }  from '../../Redux-store'


const TodoList = () => {
    const todoItems = useSelector((state: RootState) => state.todos.todos)
    const totalCount = todoItems.length
    const completedCount = todoItems.filter(item => item.completed).length
    const importantCount = todoItems.filter(item => item.important).length

    return (
        <div className="todo-list-container">
            <Card className="stats-card">
                <Row gutter={16}>
                    <Col span={8}>
                        <div className="stat-item">
                            <div className="stat-number">{totalCount}</div>
                            <div className="stat-label">总任务数</div>
                        </div>
                    </Col>
                    <Col span={8}>
                        <div className="stat-item">
                            <div className="stat-number">{completedCount}</div>
                            <div className="stat-label">已完成任务</div>
                        </div>
                    </Col>
                    <Col span={8}>
                        <div className="stat-item">
                            <div className="stat-number">{importantCount}</div>
                            <div className="stat-label">重要任务</div>
                        </div>
                    </Col>
                </Row>
            </Card>

            <Divider>今日待办事项</Divider>

            <div className="todo-items">
                {todoItems.map(item => (
                    <TodoItem 
                    key={item.id} 
                    id={item.id}
                    title={item.title}
                    description={item.description}
                    completed={item.completed}
                    important={item.important} 
                    date={item.date} 
                    />
                ))}
            </div>
            
            <div className="hint-box">
                提示：点击任务可以标记完成，点击星星标记重要
            </div>
        </div>
    )
}

export default TodoList