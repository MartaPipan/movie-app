import "./login.css";
import { useRef, useState, useEffect } from "react";
import { SocialAuthList } from "../socialAuthList/socialAuthList.jsx";
import { Password } from "../password/password";
import { toast } from "react-toastify";
import { userLogin } from "../../../services/user.service.js";

export const Login = (props) => {
  const { isActive } = props;
  const [rememberMe, setRememberMe] = useState(false);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // 1. При завантаженні сторінки перевіряємо, чи був збережений email раніше
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail && emailRef.current) {
      emailRef.current.value = savedEmail;
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;

    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    const checkEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!checkEmail.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      await userLogin(email, password, rememberMe);

      // 2. Правильна робота з полями залежно від чекбокса Remember me:
      passwordRef.current.value = ""; // Пароль очищаємо завжди!

      if (rememberMe) {
        // Запам'ятовуємо пошту для майбутніх входів
        localStorage.setItem("rememberedEmail", email);
      } else {
        // Видаляємо пошту зі сховища і очищаємо інпут
        localStorage.removeItem("rememberedEmail");
        emailRef.current.value = "";
      }

      toast.success(
        rememberMe
          ? "Login success! Saved in Local Storage"
          : "Login success! Saved in Session Storage"
      );
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className={["form-panel", isActive ? "form-panel--visible" : "form-panel--login-hidden"].join(" ")}>
      <div className={"form-inner"}>
        <h2 className={"form-title"}>Sign In</h2>

        <form onSubmit={handleSubmit} noValidate className={"auth-form"} autoComplete="off">
          <div className={"field-group"}>
            <input
              type="text"
              name="login_email_input"
              ref={emailRef}
              autoComplete="off"
              placeholder="Login or Email"
              className={"auth-input"}
            />
          </div>

          <Password passwordRef={passwordRef} />
          <div className={"form-options"}>
            <label className={"checkbox-label"}>
              <input
                type="checkbox"
                name="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className={"checkbox-input"}
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              onClick={() => toast.info("Password recovery coming soon")}
              className={"forgot-link"}
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" className={"primary-btn"}>
            LOGIN
          </button>
        </form>

        <div className={"social-section"}>
          <div className={"social-divider"}>
            <span className={"social-divider-line"} />
            <span className={"social-divider-text"}>or sign in with</span>
            <span className={"social-divider-line"} />
          </div>

          <SocialAuthList />
        </div>
      </div>
    </div>
  );
};
