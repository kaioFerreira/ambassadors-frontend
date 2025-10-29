import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CountUp } from "countup.js";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export function getToken(): string | null {
  return localStorage.getItem("@Locavibe:token");
}

export function getLocalStorage(key: string) {
  return localStorage.getItem(key);
}

export function getDateRangeFromStorage() {
  try {
    const stored = localStorage.getItem("@Locavibe:dateRangeStore");
    if (stored) {
      const parsed = JSON.parse(stored);
      const data = parsed.state || parsed;
      if (data.gte && data.lte) {
        return { gte: data.gte, lte: data.lte };
      }
    }
  } catch (error) {
    console.warn("Failed to parse date range from storage:", error);
  }
  return null;
}

export function setToken(token: string): void {
  localStorage.setItem("@Locavibe:token", token);
}

export function removeToken(): void {
  try {
    localStorage.removeItem("@Locavibe:token");
    localStorage.removeItem("@Locavibe:selectedCompanies");
    localStorage.removeItem("@Locavibe:selectedPartners");
    localStorage.removeItem("@Locavibe:dateRangeStore");
    localStorage.removeItem("@Locavibe:filtersStore");
  } catch (error) {
    console.error("Erro ao limpar localStorage:", error);
  }
}

export function decodeToken<T = unknown>(): T | null {
  try {
    const token = getToken();
    if (!token) return null;

    return jwtDecode<T>(token);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function AnimatedCountingNumber(
  id: string,
  valueNumber: number,
  decimalPlaces: number = 1
) {
  const animateNumber = () => {
    const target = document.getElementById(id);

    if (!target) {
      return;
    }

    const countUp = new CountUp(target, valueNumber, {
      duration: 0.5,
      useEasing: true,
      separator: ".",
      decimal: ",",
      decimalPlaces: decimalPlaces,
    });

    if (!countUp.error) {
      countUp.start();
    }
  };

  const observeAnimation = () => {
    const target = document.getElementById(id);

    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNumber();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(target);
  };

  observeAnimation();
}

export function removeCharacter(cnpj: string) {
  return cnpj.replace(/[./-]/g, "");
}

export function formatData(data: string, showTime: boolean = false) {
  if (!data || data === "-") return "-";
  const dataObj = new Date(data);

  const dia = String(dataObj.getUTCDate()).padStart(2, "0");
  const mes = String(dataObj.getUTCMonth() + 1).padStart(2, "0");
  const ano = dataObj.getUTCFullYear();

  let formattedDate = `${dia}/${mes}/${ano}`;

  if (showTime) {
    const horas = String(dataObj.getUTCHours()).padStart(2, "0");
    const minutos = String(dataObj.getUTCMinutes()).padStart(2, "0");
    formattedDate += ` ${horas}:${minutos}`;
  }

  return formattedDate;
}

export function formatWhatsapp(number: string): string {
  const digits = number.replace(/\D/g, "");
  const cleaned = digits.startsWith("55") ? digits.slice(2) : digits;

  if (cleaned.length < 10 || cleaned.length > 11) return number;

  const ddd = cleaned.slice(0, 2);
  const rest = cleaned.slice(2);

  let prefix: string, suffix: string;
  if (rest.length === 9) {
    prefix = rest.slice(0, 5);
    suffix = rest.slice(5);
  } else {
    prefix = rest.slice(0, 4);
    suffix = rest.slice(4);
  }

  return `(${ddd}) ${prefix}-${suffix}`;
}

export const formatNumber = (
  value: number,
  decimalPlaces: number = 2
): string => {
  if (isNaN(value)) return "-";

  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(value);
};

export const formatReal = (value: string | number): string => {
  if (value === undefined) {
    return "-";
  }
  if (typeof value === "number") {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
    });
  }
  const cleaned = value
    .replace(/[R$\s]/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const num = parseFloat(cleaned);
  if (isNaN(num)) return value;
  return num.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
};

export const formatRentabilidade = (value: string | number): string => {
  if (typeof value === "number") {
    return value.toFixed(2) + "%";
  }
  const cleaned = value
    .replace(/[R$\s]/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const num = parseFloat(cleaned);
  if (isNaN(num)) return value;
  return num + "%";
};

export const statusMappingCompanies: Record<string, string> = {
  "66798791f9853d0018a5f3c7": "ANAPOLIS GO",
  "6723fa1e7d6894aeec9cc3a0": "UNIDADE MOVÉL",
  "667987c7f9853d0018a5f3ca": "BRASILIA DF",
  "6675839a31c5299c260f03af": "CAMPO GRANDE MS",
  "66798815f9853d0018a5f3cd": "CUIABA MT",
  "667495f531c5299c260f0384": "GOIANIA GO",
  "667987fdf9853d0018a5f3cc": "ILHEUS BA",
  "667987a4f9853d0018a5f3c8": "JATAI GO",
  "667987b0f9853d0018a5f3c9": "MINEIROS GO",
  "667987eff9853d0018a5f3cb": "PORTO SEGURO BA",
  "687ba417a5c794a802dbc3f6": "RECIFE PE",
  "6826103383d35312e760cf6e": "RIO VERDE GO",
  "687ba437a5c794a802dbc3f7": "SAO LUIS MA",
  "66cf91fd9f2c83765d42836d": "SENADOR CANEDO GO",
  "6679882af9853d0018a5f3ce": "TERESINA PI",
  "6679899ff9853d0018a5f3cf": "UBERLANDIA MG",
  "6827a6f2db9f2564a575e920": "VALPARAISO DE GOIAS GO",
  "689768ca5e09ebf876c9d51c": "CAMPINAS SP",
};

export type StatusKeyVehicles =
  | "available"
  | "missing_data"
  | "inactive"
  | "selled"
  | "use_internal"
  | "vehicle_on_reserved"
  | "under_review"
  | "trigger_opening"
  | "rented"
  | "in_ready_response"
  | "misappropriation"
  | "waiting_payment"
  | "under_preparation"
  | "in_repair"
  | "in_revision"
  | "insurance"
  | "impounded"
  | "third_party_insurance"
  | "preparation_for_sale"
  | "in_transit"
  | "under_maintenance"
  | "theft_robbery"
  | "reimbursement"
  | "triage";

export const statusColorsVehicles: Record<StatusKeyVehicles, string> = {
  available: "#059669", // Verde (Disponível)
  in_repair: "#2563eb", // Azul (Em manutenção)
  in_revision: "#a21caf", // Roxo escuro
  insurance: "#b59f00", // Amarelo escuro
  rented: "#dc2626", // Vermelho (Locado)
  under_preparation: "#ea580c", // Laranja escuro
  under_maintenance: "#f59e42", // Laranja claro (Manutenção)
  waiting_payment: "#b59f00", // Amarelo escuro
  in_transit: "#134e4a", // Azul piscina escuro
  theft_robbery: "#3d003d", // Vinho escuro
  impounded: "#0a192f", // Azul marinho escuro
  third_party_insurance: "#14532d", // Verde escuro
  preparation_for_sale: "#1e293b", // Azul escuro
  in_ready_response: "#7c3aed", // Roxo
  misappropriation: "#7f1d1d", // Vermelho escuro
  trigger_opening: "#7c2d12", // Coral escuro
  vehicle_on_reserved: "#7c6f00", // Ouro escuro
  under_review: "#3d0066", // Roxo médio escuro
  inactive: "#374151", // Cinza escuro
  selled: "#6b7280", // Cinza médio escuro
  missing_data: "#4b5563", // Cinza bem escuro
  use_internal: "#334155", // Azul acinzentado escuro
  reimbursement: "#4e342e", // Marrom escuro
  triage: "#7c4700", // Laranja escuro
};

export const statusMappingVehicles: Record<StatusKeyVehicles, string> = {
  rented: "Locado",
  available: "Disponível",
  inactive: "Inativo",
  selled: "Veiculo Vendido",
  use_internal: "Uso Interno",
  vehicle_on_reserved: "Moto Reservado",
  under_review: "Revisão Programada",
  trigger_opening: "Proteção acionada",
  missing_data: "Dados incompletos",
  under_preparation: "Em preparação",
  waiting_payment: "Aguardando pagamento",
  in_repair: "Em manutenção",
  in_revision: "Reparo estético",
  insurance: "Abertura de acionamento",
  in_ready_response: "Em pronta resposta",
  impounded: "Apreendido",
  third_party_insurance: "Seguro de Terceiros",
  preparation_for_sale: "Motos para Venda",
  in_transit: "Em trânsito",
  under_maintenance: "Em manutenção",
  theft_robbery: "Furto/Roubo",
  misappropriation: "Apropriação indébita",
  reimbursement: "Ressarcimento",
  triage: "Triagem",
};

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export function getTodayRange() {
  const today = new Date();
  return { from: today, to: today };
}

export function getLastDaysRange(days: number) {
  const today = new Date();
  const pastDate = new Date();
  pastDate.setDate(today.getDate() - days);

  return { from: pastDate, to: today };
}

export function getMonthRange() {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return { from: startOfMonth, to: endOfMonth };
}

export function getLastMonthRange() {
  const now = new Date();
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  return { from: startOfLastMonth, to: endOfLastMonth };
}

export function getYesterdayRange() {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  return { from: yesterday, to: yesterday };
}

export function getThisWeekRange() {
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const endOfWeek = new Date(today);
  endOfWeek.setDate(today.getDate() + (6 - today.getDay()));

  return { from: startOfWeek, to: endOfWeek };
}

export function getMaxRange() {
  const maxDate = new Date();
  const minDate = new Date(2023, 2, 1);
  return { from: minDate, to: maxDate };
}

export function getLastWeekRange() {
  const today = new Date();
  const startOfLastWeek = new Date(today);
  startOfLastWeek.setDate(today.getDate() - 7 - today.getDay());
  const endOfLastWeek = new Date(today);
  endOfLastWeek.setDate(today.getDate() - today.getDay());

  return { from: startOfLastWeek, to: endOfLastWeek };
}

export function getYearRange() {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const endOfYear = new Date(now.getFullYear(), 11, 31);

  return { from: startOfYear, to: endOfYear };
}

export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();

  const dateLocal = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
  const nowLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffTime = nowLocal.getTime() - dateLocal.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `Hoje, ${hours}:${minutes}`;
  } else if (diffDays === 1) {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `Ontem, ${hours}:${minutes}`;
  } else if (diffDays > 1 && diffDays < 7) {
    return `${diffDays} dias atrás`;
  } else if (diffDays >= 7 && diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks} ${weeks === 1 ? "semana" : "semanas"} atrás`;
  } else if (diffDays >= 30 && diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months} ${months === 1 ? "mês" : "meses"} atrás`;
  } else if (diffDays >= 365) {
    const years = Math.floor(diffDays / 365);
    return `${years} ${years === 1 ? "ano" : "anos"} atrás`;
  } else {
    return formatData(dateString, true);
  }
}

export function exportToCSV<T extends Record<string, unknown>>(
  data: T[],
  filename: string,
  columnLabels?: Record<keyof T, string>
): void {
  if (!data || data.length === 0) {
    console.warn("Nenhum dado para exportar");
    return;
  }

  const headers = Object.keys(data[0]) as (keyof T)[];

  const csvHeaders = headers
    .map((header) => columnLabels?.[header] || String(header))
    .join(",");

  const csvRows = data.map((row) =>
    headers
      .map((header) => {
        const value = row[header];
        const stringValue = String(value || "");
        return stringValue.includes(",") ||
          stringValue.includes('"') ||
          stringValue.includes("\n")
          ? `"${stringValue.replace(/"/g, '""')}"`
          : stringValue;
      })
      .join(",")
  );

  const csvContent = [csvHeaders, ...csvRows].join("\n");

  const blob = new Blob(["\ufeff" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const link = document.createElement("a");

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
