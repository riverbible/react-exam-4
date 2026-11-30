import React from 'react'
import { Link, useParams } from 'react-router-dom'

const AboutDetail = () => {
  const { id } = useParams()
  return (
    <div>
      <h2>{id}번의 페이지</h2>
      <Link to={'/about'}>소개로 돌아가기</Link>
    </div>
  )
}

export default AboutDetail
