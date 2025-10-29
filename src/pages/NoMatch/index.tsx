import { FiAlertTriangle } from "react-icons/fi";

export default function NoMatch() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="space-y-8 text-center">
        <div className="flex justify-center">
          <FiAlertTriangle className="h-24 w-24 text-lvPrimaryColor" />
        </div>

        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-foreground">404</h1>
          <h2 className="text-2xl font-semibold text-foreground">
            Página não encontrada!
          </h2>
          <p className="mx-auto max-w-md text-muted-foreground">
            A página que você está procurando não existe ou foi removida.
          </p>
        </div>

        <div className="flex justify-center"></div>
      </div>
    </div>
  );
}
