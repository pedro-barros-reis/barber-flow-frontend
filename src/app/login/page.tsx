import { Scissors } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const LoginPage = () => {
  return (
    <div className="container-fluid bg-background flex min-h-screen items-center justify-center p-4">
      <div className="animate-fade-in w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="bg-gradient-primary mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl">
            <Scissors size={32} />
          </div>
          <h1 className="mb-2 text-3xl font-bold">BarberFlow</h1>
          <p className="text-muted-foreground">Acesse sua conta</p>
        </div>
        <div className="card-premium">
          <form noValidate>
            <FieldGroup>
              <FieldSet>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      type="email"
                      id="email"
                      placeholder="seu@email.com"
                      required
                      className="h-10"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="password">Senha</FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      required
                      className="h-10"
                    />
                  </Field>
                </FieldGroup>
              </FieldSet>
              <div className="-mt-4 text-right">
                <button className="text-primary hover:text-primary-glow text-sm transition-colors">
                  Esqueceu a senha?
                </button>
              </div>
              <Field orientation="horizontal" className="w-full">
                <Button type="submit" className="w-full">
                  Entrar
                </Button>
              </Field>
            </FieldGroup>
          </form>
          <div className="mt-6 text-center">
            <p className="text-muted-foreground text-sm">
              Ainda não tem uma conta?&nbsp;
              <button className="text-primary hover:text-primary-glow font-medium transition-colors">
                Cadastre-se
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
