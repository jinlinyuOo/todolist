// import React from "react"
import styles from "./header.module.less"
import { Layout, Typography } from "antd"

const { Header: AntHeader } = Layout
const { Title } = Typography

const Header = () => {
    return (
        <AntHeader className={styles.header}>
            <Title level={2} className={styles.title}>
                My Todo List
            </Title>
            <div className={styles.subtitle}>我的专属清单</div>
        </AntHeader>
    )
}

export default Header