import React from "react"
import './Header.css'
import { Layout, Typography } from "antd"

const { Header: AntHeader } = Layout
const { Title } = Typography

const Header = () => {
    return (
        <AntHeader className="app-header">
            <Title level={2} className="header-title">
                My Todo List
            </Title>
            <div className="header-subtitle">我的专属清单</div>
        </AntHeader>
    )
}

export default Header