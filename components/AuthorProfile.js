import React from 'react'

export default function AuthorProfile({ name = 'Jonathan Smith', img = '/images/avatars/user-05.jpg', children }) {
  return (
    <div className="author-profile">
      <img src={img} alt="" />
      <div className="about">
        <h4><a href="#">{name}</a></h4>
        <p>{children}</p>
        <ul className="author-social">
          <li><a href="#">Facebook</a></li>
          <li><a href="#">Twitter</a></li>
          <li><a href="#">GooglePlus</a></li>
          <li><a href="#">Instagram</a></li>
        </ul>
      </div>
    </div>
  )
}
