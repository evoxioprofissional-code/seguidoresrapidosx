export type Platform =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "kwai"
  | "facebook"
  | "twitter";

export type ServiceCategory =
  | "seguidores"
  | "curtidas"
  | "visualizacoes"
  | "comentarios"
  | "compartilhamentos"
  | "inscritos";

export type PricingMode = "fixed" | "markup" | "multiplier";

export interface Service {
  id: string;
  name: string;
  platform: Platform;
  category: ServiceCategory;
  description: string;
  /** custo por 1.000 (o que pagamos ao fornecedor) */
  cost: number;
  /** preço de venda por 1.000 (o que o cliente paga) */
  price: number;
  min: number;
  max: number;
  /** velocidade média estimada (texto curto) */
  speed: string;
  refill: boolean;
  active: boolean;
  featured?: boolean;
  quality: "padrao" | "premium";
  /** modo de precificação usado no admin */
  pricingMode: PricingMode;
  /** parâmetro do modo (markup % ou multiplicador) */
  pricingValue: number;
}

export type OrderStatus =
  | "pendente"
  | "processando"
  | "concluido"
  | "parcial"
  | "cancelado";

export interface Order {
  id: string;
  serviceId: string;
  serviceName: string;
  platform: Platform;
  userId: string;
  userName: string;
  link: string;
  quantity: number;
  charge: number;
  startCount: number;
  remains: number;
  status: OrderStatus;
  createdAt: string;
  refillEligible: boolean;
}

export type TxType = "deposito" | "compra" | "estorno" | "ajuste";

export interface Transaction {
  id: string;
  type: TxType;
  description: string;
  amount: number; // positivo entra, negativo sai
  createdAt: string;
  method?: "pix" | "cartao" | "sistema";
  status: "confirmado" | "pendente";
}

export type UserRole = "usuario" | "admin";

export interface Account {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  balance: number;
  totalSpent: number;
  ordersCount: number;
  createdAt: string;
  status: "ativo" | "suspenso";
}
