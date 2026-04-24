# Learn Radix Select

这是一个用于学习组件库设计的练习项目。

项目目标是通过模仿 Radix UI 的组件设计方式，一步一步理解一个 Select 组件应该如何拆分、通信、管理状态和处理交互。目前项目中已经实现了一套基础版的 Select 组件，后续还会继续完善更多功能。

## 项目目标

这个项目不是为了直接复制 Radix 的源码，而是通过手写一个简化版 Select，学习它背后的设计思想：

- 复合组件模式如何组织组件
- `Root`、`Trigger`、`Value`、`Content`、`Item` 等组件如何分工
- 组件之间如何通过 Context 通信
- 受控和非受控状态如何兼容
- Select 的选项如何注册和收集
- 键盘交互、选中态、高亮态如何设计
- Portal 和基础定位如何实现

## 当前实现

当前已经实现了一个基础版的 Radix 风格 Select，代码位于：

```txt
src/learn-radix-select
```

主要组件包括：

- `SelectRoot`
- `SelectTrigger`
- `SelectValue`
- `SelectContent`
- `SelectItem`
- `SelectItemText`
- `SelectItemIndicator`
- `SelectPortal`

目前支持的能力：

- 复合组件写法
- 受控和非受控 `value`
- 受控和非受控 `open`
- 选项文本注册
- item collection 收集
- 当前选中项展示
- 选中指示器
- 禁用项
- 高亮状态
- 基础键盘操作
- Portal 渲染
- Content 对齐 Trigger 的基础定位
- 关闭时保持 Content 挂载，用于提前完成选项收集

## 示例

示例入口在：

```txt
src/learn-radix-select/Demo.tsx
```

大致用法如下：

```tsx
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectContent,
  SelectItem,
  SelectItemText,
  SelectItemIndicator,
} from './learn-radix-select'

export function Demo() {
  return (
    <SelectRoot defaultValue="react">
      <SelectTrigger>
        <SelectValue placeholder="请选择框架" />
      </SelectTrigger>

      <SelectPortal>
        <SelectContent>
          <SelectItem value="react">
            <SelectItemText>React</SelectItemText>
            <SelectItemIndicator>selected</SelectItemIndicator>
          </SelectItem>

          <SelectItem value="vue">
            <SelectItemText>Vue</SelectItemText>
            <SelectItemIndicator>selected</SelectItemIndicator>
          </SelectItem>
        </SelectContent>
      </SelectPortal>
    </SelectRoot>
  )
}
```

## 本地运行

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

构建项目：

```bash
npm run build
```

预览构建结果：

```bash
npm run preview
```

## 技术栈

- React
- TypeScript
- Vite
- Radix UI

其中 Radix UI 主要用于学习和对照设计思路，`src/learn-radix-select` 中的 Select 是手写实现。

## 后续计划

后续计划继续完善：

- 更完整的无障碍属性
- 更接近 Radix 的 collection 机制
- 更完善的键盘导航
- 滚动区域和视口组件
- 更完整的定位逻辑
- 搜索版 Select
- 多选 Select
- tags 模式
- 虚拟滚动
- 更系统的状态样式和主题 token

## 说明

这是一个学习型项目，重点在于理解组件库内部设计，而不是直接作为生产组件使用。项目会随着学习过程持续迭代。
