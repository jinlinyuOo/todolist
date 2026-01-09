import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

//定义待办事项的类型
export interface Todo {
    id: number
    title: string
    description: string
    completed: boolean
    important: boolean
    date: string
}
//定义初始状态类型
interface TodoState {
    todos: Todo[] //所有待办事项
}
//初始数据
const initialState: TodoState = {
    todos: [],
}
//创建todoSlice
const todoSlice = createSlice({
    name:'todos',
    initialState,
    reducers:{   //功能
        //添加待办事项
        addTodo:(state,action: PayloadAction<Omit<Todo,'id'>>)=>{
            //action.payload 不含id,是传递过来的新代办事项数据。
            const newTodo: Todo = {
                id: Date.now(), //使用时间戳作为唯一ID
                ...action.payload,
            }
            state.todos.unshift(newTodo)   //放在开头
        },
    
        deleteTodo:(state,action: PayloadAction<number>) => {
            //action.payload 是要删除的待办事项的ID，通过id删除
            state.todos = state.todos.filter(todo => todo.id !== action.payload)
        },
        
        editTodo:(state,action: PayloadAction<Todo>) => {
            //action.payload 是修改后todo
            const index = state.todos.findIndex(todo => todo.id === action.payload.id)
            if(index !== -1) {
                state.todos[index] = action.payload
            }
        }
        

    //其他待办功能



    }
})

export const { addTodo, deleteTodo,editTodo } = todoSlice.actions

export default todoSlice.reducer