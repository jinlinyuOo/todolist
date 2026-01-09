// import React from 'react'
import { Row, Col, Card, Divider } from 'antd'
import styles from './TodoList.module.less'
import TodoItem from './TodoItem'

const todoItems = [
    {
        id: 1,
        title: "完成项目报告",
        description: "撰写并提交项目进度报告",
        completed: false,
        important: true,
        date: "2023-04-05"
    },
    {
        id: 2,
        title: "准备会议材料",
        description: "整理并打印会议所需资料",
        completed: true,
        important: false,
        date: "2023-04-04"
    },
    {
        id: 3,
        title: "回复客户邮件",
        description: "处理客户反馈并回复邮件",
        completed: false,
        important: true,
        date: "2023-04-06"
    }
]

const TodoList = () => {

    const totalCount = todoItems.length
    const completedCount = todoItems.filter(item => item.completed).length
    const importantCount = todoItems.filter(item => item.important).length



    return (
        <div className={styles.todoListContainer}>
            <Card className={styles.statsCard}>
                <Row gutter={16}>
                    <Col span={8}>
                        <div className={styles.statItem}>
                            <div className={styles.statNumber}>{totalCount}</div>
                            <div className={styles.statLabel}>总任务数</div>
                        </div>
                    </Col>
                    <Col span={8}>
                        <div className={styles.statItem}>
                            <div className={styles.statNumber}>{completedCount}</div>
                            <div className={styles.statLabel}>已完成任务</div>
                        </div>
                    </Col>
                    <Col span={8}>
                        <div className={styles.statItem}>
                            <div className={styles.statNumber}>{importantCount}</div>
                            <div className={styles.statLabel}>重要任务</div>
                        </div>
                    </Col>
                </Row>
            </Card>

            <Divider>今日待办事项</Divider>

            <div className={styles.todoItems}>
                {todoItems.map(item => (
                    <TodoItem 
                    key={item.id} 
                    title={item.title}
                    description={item.description}
                    completed={item.completed}
                    important={item.important} 
                    date={item.date} 
                    />
                ))}
            </div>
            
            <div className={styles.hint}>
                提示：点击任务可以标记完成，点击星星标记重要
            </div>
        </div>
    )
}

export default TodoList