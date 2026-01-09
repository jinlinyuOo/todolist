import React, { useState } from "react"
import { Card, Input, Button, message, Space } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useDispatch } from 'react-redux'
import { addTodo } from '../../../Redux-store/slices/todoSlice'

import './AddTodo.css'

const { TextArea } = Input

const AddTodo = () => {
    const [title,setTitle] = useState("")
    const [description,setDescription] = useState("")

    const dispatch = useDispatch()
    
    const handleSubmit = () => {
        if (!title.trim()) {
            message.error("标题不能为空！")
            return
        }
        const newTodo = {
            title: title.trim(),
            description: description.trim(),
            completed: false,
            important: false,
            date: new Date().toLocaleString('zh-CN',{
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
            }),
        }
        dispatch(addTodo(newTodo))
        message.success("待办事项添加成功！")
        setTitle("")
        setDescription("")
    }

    return (
        <div className="add-todo-container">
            <Card className="add-todo-card" title="添加新待办事项">
                <div className ="add-todo-form">

                    {/* 输入标题 */}
                    <div className="form-group">
                        <label>标题:</label>
                        <Input 
                            placeholder="请输入待办事项标题" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            maxLength={50}
                            size='large'
                        />
                        <div className="char-count">{title.length}/50</div>
                    </div>

                    {/* 输入描述 */}
                    <div className="form-group">
                        <label>描述:</label>
                        <TextArea 
                            placeholder="请输入待办事项描述" 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                            rows={3}
                            maxLength={200}
                        />
                        <div className="char-count">{description.length}/200</div>
                    </div>

                    {/* 添加按钮 */}
                    <div className="form-actions">
                        <Space>
                            <Button 
                                type="primary" 
                                icon={<PlusOutlined />}
                                onClick={handleSubmit}
                                size='large'
                            >
                                添加待办事项
                            </Button>
                            <Button 
                                onClick={() => {
                                    setTitle('')
                                    setDescription('')
                                }}
                            >
                                重置
                            </Button>
                        </Space>
                    </div>

                    {/* 使用提示信息 */}
                    <div className="usage-tips">
                        <p>提示：添加新的待办事项</p>
                        <ul>
                            <li>标题为必填项，最多50个字符。</li>
                            <li>描述为选填项，最多200个字符。</li>
                            <li>点击“添加待办事项”按钮提交。</li>
                            <li>点击“重置”按钮清空输入框。</li>
                        </ul>
                    </div>
                </div>
            </Card>
        </div>
    )
}

export default AddTodo