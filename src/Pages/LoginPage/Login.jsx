import React, { useState } from 'react';
import {useNavigate } from 'react-router-dom';
import './LoginStyle.css'
function Login() {
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    Name:'',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState({
    Name:'',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // التحقق من الاسم
  const validateName = (Name) => {
    const re =/Full Name required/;
    return re.test(Name);
  };

  // التحقق من صحة البريد الإلكتروني
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };
  
  // التحقق من قوة كلمة المرور
  const validatePassword = (password) => {
    // يجب أن تحتوي على 8 أحرف على الأقل، حرف كبير، حرف صغير، ورقم
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
    return re.test(password);
  };
  
  // معالجة تغيير المدخلات
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // مسح رسالة الخطأ عند البدء بالكتابة
    setErrors({
      ...errors,
      [name]: ''
    });
  };
  
  // التحقق من جميع الحقول
  const validateForm = () => {
    const newErrors = {
      Name:'',
      email: '',
      password: '',
      confirmPassword: ''
    };
    
    let isValid = true;
    // التحقق من الاسم
      if (!formData.Name) {
      newErrors.Name ='Full Name required';
      isValid = false;
    } else if (!validateName(formData.Name)) {
      newErrors.Name = 'Full Name required';
      isValid = false;
    }
    // التحقق من البريد الإلكتروني
    if (!formData.email) {
      newErrors.email ='Email address required';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email address';
      isValid = false;
    }
    
    // التحقق من كلمة المرور
    if (!formData.password) {
      newErrors.password = 'Password required';
      isValid = false;
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'The password must contain at least 8 characters'
                      
      isValid = false;
    }
    
    // التحقق من تأكيد كلمة المرور
    if (!formData.confirmPassword) {
      newErrors.confirmPassword ='Password confirmation is required';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'The password does not match';
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };
  
  // معالجة إرسال النموذج
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // هنا عادةً ستكون هناك استدعاء API لتسجيل الدخول
      setIsSubmitted(true);
      console.log('بيانات التسجيل:', formData);
      
      // إعادة تعيين النموذج بعد 3 ثوان
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          Name:'',
          email: '',
          password: '',
          confirmPassword: ''
        });
      }, 3000);
    }
  };
  
  // العودة إلى الصفحة الرئيسية
  const goToHome = () => {
        navigate('/');
    };

return (
    <div className="ContainerLogin">
        <div className="title">
        <h1>Login</h1>
    </div>
    
    <div className="main-content">
        <div className="login-container">
            {isSubmitted ? (
            <div className="success-message">
                <h2>Registration successful.</h2>
                <p> Your account has been successfully created. You will be redirected to the homepage shortly.</p>
                <div className="loader"></div>
            </div>
        ) : (
            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">   
                <input
                    type="Name"
                    id="Name"
                    name="Name"
                    value={formData.Name}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                />
              </div>
            <div className="form-group">   
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={errors.email ? 'error' : ''}
                    placeholder="example@domain.com"
                />
                {errors.email && <div className="error-message">{errors.email}</div>}
            </div>
            
            <div className="form-group">
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={errors.password ? 'error' : ''}
                    placeholder="Enter a strong password"
                />
                {errors.password && <div className="error-message">{errors.password}</div>}
                <div className="password-hint">
                </div>
            </div>
            <div className="form-group">
                <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={errors.confirmPassword ? 'error' : ''}
                    placeholder="Confirm password"
                />
                {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
            </div>
            
            <div className="form-actions">
                <button type="submit" className="Buttons">
                Login
                </button>
                <button onClick={goToHome} className="Buttons">
                        Back to Home
            </button>
            </div>
            </form>
        )}
        </div>
    </div>
    </div>
    );
}

export default Login;