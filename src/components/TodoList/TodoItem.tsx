// import React from "react"
import { Card, Tag, Space} from 'antd'
import { 
    ClockCircleOutlined, 
    CheckCircleOutlined,
    StarOutlined
} from '@ant-design/icons'
import styles from "./TodoList.module.less"

interface TodoItemProps {
    title: string
    description: string
    completed: boolean
    important: boolean
    date: string
}

const TodoItem = ({ title, description, completed, important, date }: TodoItemProps) => {
    
    
    return (
        <Card className={`${styles.todoItem} ${completed ? styles.completed : ''}`}>
            <div className={styles.itemContent}>
                <div className={styles.itemHeader}>
                    <Space>
                        {completed ? (
                            <CheckCircleOutlined className={styles.completedIcon} />
                        ) : (
                            <ClockCircleOutlined className={styles.pendingIcon} />
                        )}
                        <h3 className={styles.title}>{title}</h3>
                        {important && <StarOutlined className={styles.importantIcon} />}
                    </Space>
                </div>

                <p className={styles.description}>{description}</p>

                <div className={styles.itemFooter}>
                    <Tag color={completed ? "success" : "processing"}>
                        {completed ? "已完成" : "进行中"}
                    </Tag>
                    <span className={styles.date}>
                        <ClockCircleOutlined /> {date}  
                    </span>
                </div>
            </div>
        </Card>
    )
}

export default TodoItem
