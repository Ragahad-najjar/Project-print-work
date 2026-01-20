import React, { useEffect, useState } from 'react'
import './BtmHeaderStyle.css'
import { MdArrowDropDown } from "react-icons/md";
import { Link, useLocation } from 'react-router-dom';
import { FaUserPlus } from "react-icons/fa6";
const ListNav =[
  {id:1 ,title:"Home", Link:'/'},
  {id:2 ,title:"About", Link:''},
  {id:3 ,title:"Products", Link:''},
]
const BtmHeader = () => {
const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const handleLoginClick = () => {
    setShowLogin(true);
    setError('');
  };

  const handleCloseLogin = () => {
    setShowLogin(false);
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // التحقق من صحة الإدخال
    if (!email || !password) {
      setError('يرجى ملء جميع الحقول');
      return;
    }

    if (!validateEmail(email)) {
      setError('البريد الإلكتروني غير صحيح');
      return;
    }

    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    // في الواقع هنا نرسل البيانات إلى الخادم
    // ولكن هنا سنقوم بمحاكاة تسجيل الدخول الناجح
    setError('');
    setIsLoggedIn(true);
    setUserEmail(email);
    setShowLogin(false);
    setEmail('');
    setPassword('');
    
    console.log('بيانات تسجيل الدخول:', { email, password });
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
  };




  const [listOpen, setListOpen] = useState(false);

  const location =useLocation();
  const[categories,SetCategories]=useState([]);
  useEffect (()=>{
    fetch('https://dummyjson.com/products/categories')
    .then((res)=> res.json())
    .then((data)=>SetCategories(data))
  },[])
    console.log(categories);
      const toggleList = () => {
    setListOpen((prev) => !prev);
  };
  return (
    <div className='BtmHeader'>
      <div className="Container">
        <nav className='NavBar'>
          <div className="categoryNavBar">
            <div className='categoryNavBar_Btn'>
              <p>Browse Category</p>
              <MdArrowDropDown  onClick={toggleList}/>
            </div>
              {listOpen && (
            <div className="categoryNavBar_list" >
              {categories.map((category) => (
                <Link key={category.slug} to={`/${category.slug}`}>{category.name}</Link>
              ))}
            </div>
              )}
          </div>
          <div className="ListNavBar">
            <ul>
              {ListNav.map((items) => (
                <li className={location.pathname === items.Link ?"active" : "" }><Link key={items.id} to={items.Link}>{items.title}</Link></li>
            ))}
            </ul>
          </div>
        </nav>
        <div className='Icon_nav'>
          
      {isLoggedIn ? (
  <div className="login-icon" onClick={() => alert("قائمة المستخدم ستفتح هنا")}>
    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4"></circle>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    </svg>
  </div>
) : (
  <div className="login-icon" onClick={handleLoginClick}>
    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  </div>
)}
        </div>
        {showLogin && (
        <div className="modal-overlay">
          <div className="login-modal">
            <div className="modal-header">
              <h2>Login </h2>
              <button className="close-btn" onClick={handleCloseLogin}>
                ✕
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="login-form">
              {error && <div className="error-message">{error}</div>}
              
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter E-mail"
                  autoFocus
                />
              </div>
              
              <div className="form-group">
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                />
              </div>
              
              <button type="submit" className="submit-btn">
                Login 
              </button>
            </form>
            
            <div className="modal-footer">
              <Link to="/login">Create a new account</Link>
            </div>
          </div>
        </div>
      )}

      </div>
    </div>
  )
}

export default BtmHeader         