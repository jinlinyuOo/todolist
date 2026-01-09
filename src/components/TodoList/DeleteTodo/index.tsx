import React from "react"
import { Modal, Button, message } from 'antd'
import { ExclamationCircleFilled, DeleteOutlined } from '@ant-design/icons'
import { deleteTodo } from '../../../Redux-store/slices/todoSlice'
import { useDispatch } from 'react-redux'

const { confirm } = Modal

interface DeleteTodoProps {
    todoId: number;
    todoTitle: string;
}

const DeleteTodo = ({ 
    todoId, 
    todoTitle,
    }: DeleteTodoProps) => {
    
    const dispatch = useDispatch()

    const onDelete = (todoId : number) => {
        dispatch(deleteTodo(todoId))
    }
    
    const showDeleteConfirm = () => {
        confirm({
            title: '确认删除',
            icon: <ExclamationCircleFilled style={{ color: '#ff4d4f' }} />,
            content: `确认要删除 "${todoTitle}"?删除后无法恢复`,
            okText: '删除',
            okType: 'danger',
            cancelText: '取消',
            centered: true,
            onOk() {
                onDelete(todoId)
                message.success('删除成功')
            },
            onCancel() {
                console.log('取消删除')
            }
        })
    }


    return (
        <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={showDeleteConfirm}
            title="删除此项"  //鼠标悬停显示
            >
            删除
        </Button>
    )
}


export default DeleteTodo