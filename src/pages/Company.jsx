import React from 'react'

const Company = () => {
  const dummy = [
    { id: 1, title: "React Router 시작하기" },
    { id: 2, title: "URL 파라미터 이해하기" },
    { id: 3, title: "NavLink와 활성 스타일" },
  ];
  return (
    <div>
      <h2>Company</h2>
      <ul>
        {dummy.map((c) => (
          <li key={c.id}>
            {c.id}-{c.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Company
