# React Rendering Performance: Understanding Re-renders

A smooth React application depends on efficient rendering. As applications grow, unnecessary component updates can impact performance, especially in dashboards, large forms, and data-heavy interfaces.

Understanding why React re-renders and how to control rendering behavior helps build faster and more maintainable applications.

## How React Rendering Works

React follows a component-based rendering approach.

A component can re-render when:

- State changes
- Props change
- Parent component re-renders
- Context values update

Not every re-render is a problem, but unnecessary renders in large component trees can affect performance.

---

## Identify Unnecessary Re-renders

Before optimizing, measure the problem.

Useful tools:

- React DevTools Profiler
- Chrome Performance Panel
- Browser Performance Monitor

Look for:

- Components rendering too frequently
- Expensive calculations running repeatedly
- Large lists updating unnecessarily

---

## 1. Use React.memo for Stable Components

`React.memo` prevents a component from re-rendering when its props have not changed.

Example:

```jsx
const UserCard = React.memo(({ user }) => {
  return <div>{user.name}</div>;
});