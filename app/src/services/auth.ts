const API_URL = process.env.EXPO_PUBLIC_API_URL;

export type RegisterData = {
  name: string;
  username: string;
  email: string;
  password: string;
  cpf: string;
  birthDate: string; 
};

export type Me = {
  id: number;
  name: string;
  username: string;
  email: string;
};

type RequestOptions = {
  method?: "GET" | "POST";
  body?: unknown;
  token?: string;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  let res: Response;

  try {
    res = await fetch(`${API_URL}${path}`, {
      method: options.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new Error("Não foi possível conectar ao servidor");
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message;
    throw new Error(
      Array.isArray(message) ? message.join("\n") : message ?? "Erro inesperado"
    );
  }

  return data as T;
}

export function login(email: string, password: string) {
  return request<{ access_token: string }>("/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function register(data: RegisterData) {
  return request<{ access_token: string }>("/auth/register", {
    method: "POST",
    body: data,
  });
}

export function getMe(token: string) {
  return request<Me>("/auth/me", { token });
}