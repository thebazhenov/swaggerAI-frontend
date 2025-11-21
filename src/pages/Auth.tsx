import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const Auth: React.FC = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login: doLogin, isAuthenticated, logout, user } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const path = isRegister ? "http://localhost:8000/auth/register" : "http://localhost:8000/auth/login";
      const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ email: login, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.detail || data?.message || res.statusText || "Ошибка сервера");

      setMessage(isRegister ? "Регистрация успешна" : "Вход выполнен");
      if (data?.id) {
        // backend returns UserRead without token, use email and id as authenticated user
        doLogin(undefined, data?.email ?? login, data?.id ?? null);
      }
      setTimeout(() => navigate("/"), 700);
    } catch (err: any) {
      setMessage(err?.message || "Не удалось выполнить запрос");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md p-6">
        <div>
          <h2 className="text-center text-2xl font-semibold leading-7">
            {isRegister ? "Регистрация" : "Вход в аккаунт"}
          </h2>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            {isRegister ? "Создайте новый аккаунт" : "Введите логин и пароль"}
          </p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-3">
            <Input
              id="login"
              name="login"
              type="text"
              autoComplete="username"
              required
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="Email"
            />

            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Пароль"
            />
          </div>

          <div className="flex items-center justify-between">
            <Button variant="link" type="button" onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? "Уже есть аккаунт? Войти" : "Нет аккаунта? Зарегистрироваться"}
            </Button>
          </div>

          <div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (isRegister ? "Регистрация..." : "Вход...") : isRegister ? "Зарегистрироваться" : "Войти"}
            </Button>
          </div>

          {message && (
            <div className="mt-2 text-center text-sm text-red-600">{message}</div>
          )}
        </form>

        {isAuthenticated && (
          <div className="mt-4 text-center">
            <div className="text-sm text-muted-foreground">Вход как {user ?? login}</div>
            <Button variant="outline" className="mt-2" onClick={logout}>Выйти</Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Auth;
