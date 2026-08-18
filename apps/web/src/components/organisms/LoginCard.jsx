import React from 'react';
import BrandMark from '../atoms/BrandMark';
import SocialIconButton from '../atoms/SocialIconButton';
import FormField from '../molecules/FormField';
import githubIcon from '/github.png';
import gmailIcon from '/gmail.png';

const LoginCard = () => {
  return (
    <div className="auth-shell">
      <div className="auth-visual" aria-label="Banner promocional do login">
        <img
          src="/banner-login.png"
          alt="Pessoa trabalhando em um computador com tema tecnológico"
        />
        <div className="auth-visual__brand">
          <BrandMark className="brand-mark--compact" />
        </div>
      </div>

      <div className="auth-panel">
        <h1>Login</h1>
        <p className="auth-subtitle">Boas-vindas! Faça seu login.</p>

        <form className="auth-form">
          <FormField
            label="Email ou usuário"
            id="login-email"
            type="text"
            placeholder="usuario123"
            autoComplete="username"
          />

          <FormField
            label="Senha"
            id="login-password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
          />

          <div className="auth-form__meta">
            <label className="checkbox-wrap" htmlFor="remember-me">
              <input id="remember-me" type="checkbox" />
              <span>Lembrar-me</span>
            </label>
            <button type="button" className="link-button">
              Esqueci a senha
            </button>
          </div>

          <button type="submit" className="primary-button">
            Login <span aria-hidden="true">→</span>
          </button>
        </form>

        <div className="social-divider">
          <span>ou entre com outras contas</span>
        </div>

        <div className="social-list" aria-label="Login com redes sociais">
          <SocialIconButton icon={githubIcon} label="Github" alt="Github" />
          <SocialIconButton icon={gmailIcon} label="Gmail" alt="Gmail" />
        </div>

        <p className="auth-signup">
          Ainda não tem conta?
          <button type="button" className="link-button link-button--accent">
            Crie seu cadastro!
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginCard;
