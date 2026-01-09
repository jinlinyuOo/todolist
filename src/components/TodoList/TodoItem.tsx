import React from "react"
import { Card, Tag, Space} from 'antd'
import { 
    ClockCircleOutlined, 
    CheckCircleOutlined,
    StarOutlined
} from '@ant-design/icons'
import './TodoList.css'

interface TodoItemProps {
    title: string
    description: string
    completed: boolean
    important: boolean
    date: string
}

const TodoItem = ({ title, description, completed, important, date }: TodoItemProps) => {
    
    
    return (
        <Card className={`todo-item ${completed ? 'completed' : ''}`}>
            <div className="item-content">
                <div className="item-header">
                    <Space>
                        {completed ? (
                            <CheckCircleOutlined className="completed-icon" />
                        ) : (
                            <ClockCircleOutlined className="pending-icon" />
                        )}
                        <h3 className="item-title">{title}</h3>
                        {important && <StarOutlined className="important-icon" />}
                    </Space>
                </div>

                <p className="item-description">{description}</p>

                <div className="item-footer">
                    <Tag color={completed ? "success" : "processing"}>
                        {completed ? "已完成" : "进行中"}
                    </Tag>
                    <span className="item-date">
                        <ClockCircleOutlined /> {date}  
                    </span>
                </div>
            </div>
        </Card>
    )
}

export default TodoItem
